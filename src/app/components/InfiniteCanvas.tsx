import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { mockBackend, CanvasItem, UserProfile } from '../../services/mockBackend';
import { SelfieBooth } from './SelfieBooth';
import { PostComposer } from './PostComposer';
import { PolaroidDetail } from './PolaroidDetail';
import { mbtiDataMap } from '../data/index';

interface InfiniteCanvasProps {
  user: UserProfile;
  onRetakeTest: () => void;
  onViewResult: () => void;
  onRefreshUser: () => void;
}

// Extend CanvasItem with visual properties for the canvas
interface VisualCanvasItem extends CanvasItem {
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

// --- CONSTANTS for Finite Canvas ---
const CANVAS_SIZE = 4000; // 4000x4000 pixels
const CANVAS_HALF = CANVAS_SIZE / 2;

export function InfiniteCanvas({ user, onRetakeTest, onViewResult, onRefreshUser }: InfiniteCanvasProps) {
  const [items, setItems] = useState<VisualCanvasItem[]>([]);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [draftPhoto, setDraftPhoto] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<VisualCanvasItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Canvas State
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  
  // Dragging State for Items
  const [draggingItemId, setDraggingItemId] = useState<string | null>(null);
  const [isOverTrash, setIsOverTrash] = useState(false);
  const [showHint, setShowHint] = useState(true); // State for hint visibility
  
  const containerRef = useRef<HTMLDivElement>(null);
  const trashRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef({ x: 0, y: 0 }); // Screen coordinates
  const itemDragStartRef = useRef({ x: 0, y: 0 }); // Item local coordinates
  const hasPositionedInitialViewRef = useRef(false);

  // Load Canvas Items
  const loadCanvas = async (showLoading = false) => {
    if (showLoading) setLoading(true);

    try {
        const data = await mockBackend.getCanvas();
        console.log('InfiniteCanvas loaded data:', data); // Debug log
        
        // Remove filter to see EVERYTHING
        // const validData = data.filter(item => item && item.photoUrl);
        const validData = data
          .filter((item) => item && item.id && item.photoUrl)
          .map((item) => ({
          ...item,
          // Ensure defaults if missing (though backend sets them)
          x: item.x ?? 0,
          y: item.y ?? 0,
          rotation: item.rotation ?? 0,
          scale: item.scale ?? 1
        }));
        
        console.log('Valid data to render:', validData); // Debug log valid items

        // IMPORTANT: When reloading, we must MERGE with current state if we want to keep
        // optimistically added items that might not be in the backend query yet (e.g. eventual consistency)
        // However, standard approach is to trust backend. If backend is slow, optimistic UI might flicker.
        // Given we just did optimistic add in handleUpload, a subsequent loadCanvas might overwrite it 
        // with old data if the DB insert isn't readable yet.
        
        // Fix: Use functional update to check for duplicates and only add truly new items from backend
        // OR simply replace if we trust backend is eventually consistent. 
        // If user says "second photo doesn't appear", it implies it appeared briefly (optimistic) then disappeared (overwrite by stale backend data).
        
        setItems(currentItems => {
            // Create a map of current items by ID for easy lookup
            const currentMap = new Map(currentItems.map(i => [i.id, i]));
            
            // Merge backend data: update existing or add new
            // Note: backend data should generally win, BUT if we just added an item locally (optimistic),
            // and backend doesn't have it yet, we want to KEEP the local one.
            
            // Strategy:
            // 1. Take all items from backend.
            // 2. Look for any items in `currentItems` that are NOT in backend data.
            // 3. If those local-only items were created recently (e.g. within last 10 seconds), keep them.
            //    Otherwise, assume they were deleted or invalid and drop them.
            
            // Simplified Strategy for now:
            // Just replace with backend data. If second photo disappears, it means backend query didn't return it.
            // Why? Maybe 'created_at' sorting or limit.
            
            // Let's try merging to preserve local items that are missing from backend (likely due to lag)
            const backendIds = new Set(validData.map(i => i.id));
            const localOnlyItems = currentItems.filter(i => !backendIds.has(i.id));
            
            // Combine: Backend Data + Local Only Items
            return [...localOnlyItems, ...validData];
        });

        setLoadError(null);
        
        return validData;
    } catch (e) {
        console.error("Failed to load canvas", e);
        setLoadError('暂时没能连接到照片墙，请重试');
        return [];
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    const initializeCanvas = async () => {
        const data = await loadCanvas(true);

        if (data.length > 0) {
            fitCanvasToItems(data);
        } else {
            centerCanvas();
        }
    };

    initializeCanvas();

    // Auto-refresh every 5 seconds
    const interval = setInterval(() => {
        loadCanvas();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const centerCanvas = () => {
    if (containerRef.current) {
        // Calculate initial scale based on screen size to show more context
        // Default was 1, which might be too zoomed in on mobile
        // Let's try 0.3 on mobile, 0.65 on desktop as a start to see more photos
        const isMobile = window.innerWidth < 768;
        const initialScale = isMobile ? 0.3 : 0.65;
        
        setOffset({ 
            x: window.innerWidth / 2, 
            y: window.innerHeight / 2 
        });
        setScale(initialScale);
    }
  };

  const fitCanvasToItems = (canvasItems: VisualCanvasItem[]) => {
    if (!containerRef.current || hasPositionedInitialViewRef.current || canvasItems.length === 0) {
        return;
    }

    const viewportWidth = containerRef.current.clientWidth || window.innerWidth;
    const viewportHeight = containerRef.current.clientHeight || window.innerHeight;
    const isMobile = viewportWidth < 768;
    const topSafeArea = user.mbti ? (isMobile ? 150 : 180) : 32;
    const bottomSafeArea = 108;
    const horizontalPadding = isMobile ? 24 : 48;
    const cardWidth = isMobile ? 220 : 260;
    const cardHeight = isMobile ? 300 : 340;

    const xs = canvasItems.map(item => item.x);
    const ys = canvasItems.map(item => item.y);
    const minX = Math.min(...xs) - cardWidth / 2;
    const maxX = Math.max(...xs) + cardWidth / 2;
    const minY = Math.min(...ys) - cardHeight / 2;
    const maxY = Math.max(...ys) + cardHeight / 2;
    const contentWidth = Math.max(maxX - minX, cardWidth);
    const contentHeight = Math.max(maxY - minY, cardHeight);
    const availableWidth = Math.max(viewportWidth - horizontalPadding * 2, 240);
    const availableHeight = Math.max(viewportHeight - topSafeArea - bottomSafeArea, 260);
    const targetScale = Math.max(
        0.1,
        Math.min(isMobile ? 0.34 : 0.45, availableWidth / contentWidth, availableHeight / contentHeight)
    );
    const contentCenterX = (minX + maxX) / 2;
    const contentCenterY = (minY + maxY) / 2;
    const viewportCenterY = topSafeArea + availableHeight / 2;

    setScale(targetScale);
    setOffset({
        x: viewportWidth / 2 - contentCenterX * targetScale,
        y: viewportCenterY - contentCenterY * targetScale,
    });
    hasPositionedInitialViewRef.current = true;
  };

  const handleRetryLoad = async (e: React.MouseEvent) => {
    e.stopPropagation();
    hasPositionedInitialViewRef.current = false;
    const data = await loadCanvas(true);
    if (data.length > 0) fitCanvasToItems(data);
  };

  const focusOnItem = (x: number, y: number) => {
      if (containerRef.current) {
          const targetScale = 1;
          setScale(targetScale);
          setOffset({
              x: window.innerWidth / 2 - x * targetScale,
              y: window.innerHeight / 2 - y * targetScale
          });
      }
  };

  // Helper to generate a random rotation between -10 and 10 degrees
  const getRandomRotation = () => Math.random() * 20 - 10;

  // Handlers
  const handlePhotoReady = (photoUrl: string) => {
    setIsCameraOpen(false);
    setDraftPhoto(photoUrl);
  };

  const handleUpload = async (details: { message: string; contact: string }) => {
    if (!draftPhoto) return;

    const newItem = await mockBackend.uploadPhoto(user.id, draftPhoto, details);
    
    // Add random rotation to the new item immediately in frontend
    // Ideally backend should store this, but for now we can apply it locally or update backend
    const randomRotation = getRandomRotation();
    // Update backend with rotation (if backend supports it, assuming it does based on VisualCanvasItem interface)
    await mockBackend.updatePosition(newItem.id, newItem.x || 0, newItem.y || 0); // This only updates pos
    // Since mockBackend.uploadPhoto doesn't accept rotation, and updatePosition only takes x,y
    // We might need to handle rotation locally or assume the backend 'getCanvas' returns it if we could save it.
    // For this mock, let's just update the local state with rotation.
    
    // Actually, looking at loadCanvas, it reads 'rotation' from backend item.
    // If backend doesn't persist rotation, it will be lost on reload.
    // Let's assume we want it persistent.
    // If mockBackend doesn't have updateRotation, we can't persist it easily without modifying backend.
    // But the user request is "when putting in", so let's ensure it has rotation in the visual state.
    
    // We append the new item optimistically instead of full reload to prevent flicker and handle state correctly
    const newItemVisual: VisualCanvasItem = {
        ...newItem,
        x: newItem.x ?? 0,
        y: newItem.y ?? 0,
        rotation: randomRotation, // Use the random rotation we just generated
        scale: newItem.scale ?? 1
    };

    setItems(prev => {
        // Prevent duplicate if user clicks fast or race condition
        if (prev.some(i => i.id === newItemVisual.id)) return prev;
        return [newItemVisual, ...prev];
    });

    setDraftPhoto(null);
    
    onRefreshUser();

    setTimeout(() => {
        focusOnItem(newItemVisual.x, newItemVisual.y);
    }, 100);
  };

  const handleDelete = async (itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('确定要删除这张照片吗？')) {
        await mockBackend.deletePhoto(itemId);
        await loadCanvas();
        onRefreshUser();
    }
  };

  // Interaction Handlers - SIMPLIFIED: No Dragging, Just Click Effect
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });

  const handleItemClick = (e: React.MouseEvent, item: VisualCanvasItem) => {
    e.stopPropagation();
    setSelectedItem(item);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (showHint) setShowHint(false); // Hide hint on interaction
    if (isCameraOpen) return;
    setIsDragging(true);
    setStartPan({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setOffset({
        x: e.clientX - startPan.x,
        y: e.clientY - startPan.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // --- Touch Zoom & Pan Logic ---
  const touchStartRef = useRef<{ x: number, y: number, dist: number } | null>(null);

  const getTouchDistance = (touches: React.TouchList) => {
      return Math.hypot(
          touches[0].clientX - touches[1].clientX,
          touches[0].clientY - touches[1].clientY
      );
  };

  const getTouchCenter = (touches: React.TouchList) => {
      return {
          x: (touches[0].clientX + touches[1].clientX) / 2,
          y: (touches[0].clientY + touches[1].clientY) / 2
      };
  };

  const handleTouchStart = (e: React.TouchEvent) => {
      if (showHint) setShowHint(false); // Hide hint on interaction
      if (isCameraOpen) return;
      
      if (e.touches.length === 2) {
          // Pinch Zoom Start
          const dist = getTouchDistance(e.touches);
          const center = getTouchCenter(e.touches);
          touchStartRef.current = { x: center.x, y: center.y, dist };
      } else if (e.touches.length === 1) {
          setIsDragging(true);
          setStartPan({ x: e.touches[0].clientX - offset.x, y: e.touches[0].clientY - offset.y });
      }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
      if (e.touches.length === 2 && touchStartRef.current) {
          e.preventDefault(); // Prevent page scroll/zoom

          const dist = getTouchDistance(e.touches);
          const center = getTouchCenter(e.touches);
          
          // Calculate Zoom
          const scaleFactor = dist / touchStartRef.current.dist;
          const minScaleX = window.innerWidth / CANVAS_SIZE;
          const minScaleY = window.innerHeight / CANVAS_SIZE;
          const minScale = Math.min(minScaleX, minScaleY, 0.1); 
          
          // Limit scale change speed for stability
          const newScale = Math.min(Math.max(scale * scaleFactor, minScale), 3);
          
          // Calculate Pan (move center) - Optional: Adjust offset to zoom into center
          // Simple zoom for now, centering on pinch point is complex without matrix math
          
          setScale(newScale);

          // Update ref for next frame
          touchStartRef.current = { x: center.x, y: center.y, dist };
      } else if (e.touches.length === 1 && isDragging) {
          setOffset({
              x: e.touches[0].clientX - startPan.x,
              y: e.touches[0].clientY - startPan.y,
          });
      }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
      if (e.touches.length < 2) {
          touchStartRef.current = null;
      }
      setIsDragging(false);
  };

  // --- Zoom Logic ---
  const handleWheel = (e: React.WheelEvent) => {
    // Only handle if not a touch pad pinch (which is often mapped to Ctrl+Wheel)
    // Actually, trackpad pinch on Chrome maps to Ctrl+Wheel.
    // Mouse wheel maps to simple deltaY.

    if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        // Zoom
        const zoomSpeed = 0.005;
        const minScaleX = window.innerWidth / CANVAS_SIZE;
        const minScaleY = window.innerHeight / CANVAS_SIZE;
        const minScale = Math.min(minScaleX, minScaleY, 0.1); 

        const newScale = Math.min(Math.max(scale - e.deltaY * zoomSpeed, minScale), 3);
        setScale(newScale);
    } else {
        // Pan (optional: verify if user wants wheel to pan or scroll)
        // If we want to prevent default scrolling of page, we should preventDefault.
        // But here we are full screen fixed, so it's fine.
        // Simple pan with wheel
        setOffset({
            x: offset.x - e.deltaX,
            y: offset.y - e.deltaY
        });
    }
  };

  // Helper to find data by character name (for compatibility circles)
  const findDataByCharName = (name: string) => {
    return Object.values(mbtiDataMap).find(d => d.characterName === name);
  };

  const userData = user.mbti ? mbtiDataMap[user.mbti] : null;

  return (
    <div 
        className="w-full h-full bg-[#FDFBF7] overflow-hidden relative cursor-grab active:cursor-grabbing select-none touch-none"
        ref={containerRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
    >
      
      {/* RE-IMPLEMENTATION OF TRANSFORM */}
      <div 
        className="absolute top-0 left-0 w-0 h-0"
        style={{ 
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` 
        }}
      >
          {/* Visual Boundary of the Finite Canvas */}
          <div 
            className="absolute border-4 border-dashed border-gray-300 bg-white shadow-2xl pointer-events-none" // Disable pointer events on bg
            style={{
                width: CANVAS_SIZE,
                height: CANVAS_SIZE,
                left: -CANVAS_HALF,
                top: -CANVAS_HALF,
                // Grid pattern inside the bounds
                backgroundImage: 'radial-gradient(#23425E 1px, transparent 1px)',
                backgroundSize: '40px 40px',
                opacity: 0.5
            }}
          />
          
          {/* Items */}
          {items.map((item) => {
            // Find theme data using item's MBTI
            const itemData = mbtiDataMap[item.mbti];
            const characterImage = itemData?.characterImage;
            const theme = itemData?.theme;
            const characterName = itemData?.characterName;
            
            const isMe = item.userId === user.id;
            const isDraggingThis = draggingItemId === item.id;
            
            // Dynamic Styles based on MBTI Theme
            const cardBg = theme?.headerRightBg || '#ffffff';
            const cardBorderColor = theme?.headerLeftBg || '#e5e7eb'; // Use IP theme color for border

            return (
                <motion.div
                    key={item.id}
                    className={`absolute w-[180px] sm:w-[220px] p-3 pb-8 shadow-xl rounded-md transform origin-center transition-shadow hover:shadow-2xl cursor-pointer
                        ${isMe ? 'z-50' : 'z-10'}
                        ${isDraggingThis ? 'z-[100] scale-110 shadow-2xl' : ''}`}
                    // Use initial/animate for Framer Motion to handle transforms correctly
                    initial={{ x: item.x, y: item.y, rotate: item.rotation }}
                    animate={{ x: item.x, y: item.y, rotate: isDraggingThis ? 0 : item.rotation }}
                    style={{
                        backgroundColor: cardBg,
                        border: `4px solid ${cardBorderColor}`,
                        left: '50%', // Position relative to center of canvas (since we translate parent)
                        top: '50%',
                        marginLeft: -90, 
                        marginTop: -120, 
                        backgroundImage: `repeating-linear-gradient(45deg, ${theme?.headerLeftBg || '#e5e7eb'}10 0, ${theme?.headerLeftBg || '#e5e7eb'}10 1px, transparent 0, transparent 50%)`,
                        backgroundSize: '10px 10px'
                    }}
                    whileHover={!isDraggingThis ? { scale: isMe ? 1.1 : 1.1, rotate: 0 } : undefined}
                    whileTap={{ scale: 0.98, rotate: 0 }}
                    role="button"
                    tabIndex={0}
                    aria-label={`查看 ${item.nickname || characterName || '用户'} 的拍立得`}
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                    onClick={(e) => handleItemClick(e, item)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedItem(item);
                        }
                    }}
                >
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-4 bg-white/50 backdrop-blur-sm border border-white/60 shadow-sm transform -rotate-1 pointer-events-none opacity-0" />
                    
                    {/* IP Character Sticker (Replaces the tape) */}
                    {characterImage && (
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 z-30 pointer-events-none drop-shadow-md transform -rotate-3">
                            <img src={characterImage} alt={item.mbti} className="w-full h-full object-contain" />
                        </div>
                    )}

                    <div className="aspect-[3/4] w-full bg-white overflow-hidden mb-2 relative pointer-events-none border border-gray-100/50">
                        <img src={item.photoUrl} alt="User" className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="font-['ZCOOL_KuaiLe'] text-center text-[#23425E] text-lg leading-none pointer-events-none truncate px-2 w-full min-h-[18px]" style={{ color: theme?.textMain || '#23425E' }}>
                        {item.nickname || characterName || '神秘食客'}
                    </div>
                </motion.div>
            );
          })}
      </div>

      {/* Data loading feedback: never leave users with an unexplained blank canvas. */}
      <AnimatePresence>
        {loading && items.length === 0 && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
            >
                <div className="bg-white/90 border-2 border-[#23425E]/15 shadow-lg rounded-3xl px-6 py-4 flex items-center gap-3 text-[#23425E] font-bold">
                    <span className="animate-spin text-2xl">🍣</span>
                    <span>正在读取大家的拍立得…</span>
                </div>
            </motion.div>
        )}

        {!loading && loadError && items.length === 0 && (
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-40 flex items-center justify-center px-6"
            >
                <div className="bg-white border-2 border-[#23425E] shadow-xl rounded-3xl px-7 py-6 text-center max-w-[320px]">
                    <div className="text-3xl mb-2">🍙</div>
                    <p className="text-[#23425E] font-bold mb-4">{loadError}</p>
                    <button
                        type="button"
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={handleRetryLoad}
                        className="rounded-full bg-[#23425E] px-6 py-2.5 text-white font-bold shadow-md hover:brightness-110"
                    >
                        重新加载
                    </button>
                </div>
            </motion.div>
        )}

        {!loading && !loadError && items.length === 0 && (
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 flex items-center justify-center px-6 pointer-events-none"
            >
                <div className="bg-white/90 border-2 border-[#23425E]/15 shadow-lg rounded-3xl px-7 py-5 text-center text-[#23425E]">
                    <div className="text-3xl mb-2">📸</div>
                    <p className="font-bold">照片墙还空着，来发布第一张吧</p>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* UI Overlay - Result Card */}
      {userData && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-auto w-[92%] max-w-[420px]">
            <motion.div 
                onClick={onViewResult}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative rounded-[28px] overflow-hidden shadow-lg cursor-pointer"
                style={{ backgroundColor: userData.theme.headerLeftBg }}
            >
                {/* Content Container */}
                <div className="flex justify-between items-center p-4 pr-2 relative z-10">
                    {/* Left Side: Text & Circles */}
                    <div className="flex flex-col gap-3 min-w-0 flex-1">
                        {/* Title & Name */}
                        <div>
                            <div className="text-white/80 text-[10px] sm:text-xs font-bold mb-0.5 tracking-wide truncate">OiShii Me! · 我的测试结果</div>
                            <h2 className="text-white text-2xl sm:text-3xl font-['ZCOOL_KuaiLe'] leading-none drop-shadow-sm truncate">
                                {userData.characterName}
                            </h2>
                        </div>
                        
                        {/* Compatibility Circles - Always One Line */}
                        <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto no-scrollbar">
                            {/* Attract */}
                            <div className="flex items-center gap-1.5 shrink-0">
                                <span className="text-white text-xs font-bold shrink-0">相吸</span>
                                <div className="flex -space-x-1.5">
                                    {userData.compatibility.attract.characters.map((char, i) => {
                                        const charData = findDataByCharName(char.name);
                                        return (
                                            <div key={i} className="w-6 h-6 rounded-full border-[1.5px] border-white overflow-hidden bg-white shadow-sm relative z-10 shrink-0" style={{ backgroundColor: charData?.theme.headerLeftBg }}>
                                                <img src={char.image} alt={char.name} className="w-full h-full object-contain p-0.5" />
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Repel */}
                            <div className="flex items-center gap-1.5 shrink-0">
                                <span className="text-white text-xs font-bold shrink-0">死党</span>
                                <div className="flex -space-x-1.5">
                                    {userData.compatibility.repel.characters.map((char, i) => {
                                        const charData = findDataByCharName(char.name);
                                        return (
                                            <div key={i} className="w-6 h-6 rounded-full border-[1.5px] border-white overflow-hidden bg-white shadow-sm relative z-10 shrink-0" style={{ backgroundColor: charData?.theme.headerLeftBg }}>
                                                <img src={char.image} alt={char.name} className="w-full h-full object-contain p-0.5" />
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Big IP Image */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 relative -mr-4 ml-2 overflow-visible">
                        <img 
                            src={userData.characterImage} 
                            alt={userData.characterName} 
                            className="w-full h-full object-contain drop-shadow-md transform scale-125 translate-y-2 origin-bottom-right" 
                        />
                    </div>
                </div>

                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/5 rounded-full blur-xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />
            </motion.div>
        </div>
      )}

      {/* Hint Overlay */}
      <AnimatePresence>
        {showHint && (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 1 }}
                className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg pointer-events-none"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                </svg>
                <span>双指捏合缩放 · 拖动浏览</span>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Trash Zone */}
      <AnimatePresence>
        {draggingItemId && (
            <motion.div
                ref={trashRef}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className={`absolute bottom-0 left-0 w-full h-32 z-[200] flex items-center justify-center transition-colors duration-300 ${
                    isOverTrash 
                        ? 'bg-red-500/80 backdrop-blur-md' 
                        : 'bg-gradient-to-t from-red-500/20 to-transparent'
                }`}
            >
                <div className={`flex flex-col items-center gap-2 transition-transform duration-300 ${isOverTrash ? 'scale-125 text-white' : 'text-red-600 scale-100'}`}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                    <span className="font-bold text-lg font-['Mochiy_Pop_One']">
                        {isOverTrash ? '松手删除' : '拖动到此处删除'}
                    </span>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <AnimatePresence>
        {!draggingItemId && !selectedItem && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-auto z-50">
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsCameraOpen(true)}
                    className="bg-white text-[#23425E] px-8 py-3 rounded-full font-bold shadow-[0_4px_12px_rgba(35,66,94,0.15)] flex items-center gap-2 active:scale-95 transition-all border-2 border-[#23425E] whitespace-nowrap min-w-max hover:bg-[#f0f9ff]"
                >
                    <span className="text-xl font-black bg-[#23425E] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm shadow-sm">+</span>
                    <span className="text-base tracking-wide font-sans font-bold">POST我自己！</span>
                </motion.button>
            </div>
        )}
      </AnimatePresence>

      {/* Camera Modal */}
      <AnimatePresence>
        {isCameraOpen && (
            <SelfieBooth 
                mbti={user.mbti || 'Unknown'} 
                characterName={user.mbti && mbtiDataMap[user.mbti] ? mbtiDataMap[user.mbti].characterName : undefined}
                characterImage={user.mbti && mbtiDataMap[user.mbti] ? mbtiDataMap[user.mbti].characterImage : undefined}
                labelColor={user.mbti && mbtiDataMap[user.mbti] ? mbtiDataMap[user.mbti].labelColor : undefined}
                labelTextColor={user.mbti && mbtiDataMap[user.mbti] ? mbtiDataMap[user.mbti].labelTextColor : undefined}
                onCapture={handlePhotoReady}
                onCancel={() => setIsCameraOpen(false)}
            />
        )}
      </AnimatePresence>

      {/* Post Editor - opens after taking or choosing a photo */}
      <AnimatePresence>
        {draftPhoto && (
            <PostComposer
                photoSrc={draftPhoto}
                characterName={user.mbti && mbtiDataMap[user.mbti] ? mbtiDataMap[user.mbti].characterName : undefined}
                characterImage={user.mbti && mbtiDataMap[user.mbti] ? mbtiDataMap[user.mbti].characterImage : undefined}
                accentColor={user.mbti && mbtiDataMap[user.mbti] ? mbtiDataMap[user.mbti].theme.headerLeftBg : undefined}
                onBack={() => {
                    setDraftPhoto(null);
                    setIsCameraOpen(true);
                }}
                onCancel={() => setDraftPhoto(null)}
                onPublish={handleUpload}
            />
        )}
      </AnimatePresence>

      {/* Polaroid Detail Preview */}
      <AnimatePresence>
        {selectedItem && (
            <PolaroidDetail
                item={selectedItem}
                personality={mbtiDataMap[selectedItem.mbti]}
                onClose={() => setSelectedItem(null)}
            />
        )}
      </AnimatePresence>

    </div>
  );
}
