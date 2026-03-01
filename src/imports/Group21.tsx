import svgPaths from "./svg-ecy47y2b48";

function Svg() {
  return (
    <div className="absolute inset-[4.4%_0_0_0]" data-name="SVG">
      <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 120.354 99.425">
        <g id="SVG">
          <path clipRule="evenodd" d={svgPaths.p2513b3c0} fill="var(--fill-0, #F1E5FF)" fillRule="evenodd" id="Fill" />
          <path d={svgPaths.p1ddcaf00} fill="var(--fill-0, #1A1A1A)" id="Outline" />
        </g>
      </svg>
    </div>
  );
}

function Eyes() {
  return (
    <div className="absolute contents inset-[59.39%_57.52%_34.48%_15.21%]" data-name="Eyes">
      <div className="absolute inset-[59.39%_57.52%_34.48%_37.18%]" data-name="Right Eye">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 6.37478 6.37478">
          <path d={svgPaths.p39395500} fill="var(--fill-0, #1A1A1A)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[59.39%_79.5%_34.48%_15.21%]" data-name="Left Eye">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 6.37478 6.37478">
          <path d={svgPaths.p2ab9ae00} fill="var(--fill-0, #1A1A1A)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Topping() {
  return (
    <div className="absolute inset-[0_27.77%_75.8%_31.36%]" data-name="Topping">
      <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 49.1899 25.1644">
        <g id="Topping">
          <path d={svgPaths.p2036a4f0} fill="var(--fill-0, #443DEB)" id="Vector" />
          <path d={svgPaths.p4929780} fill="var(--fill-0, #1A1A1A)" id="Vector (Stroke)" />
          <path d={svgPaths.pa4d4380} fill="var(--fill-0, #443DEB)" id="Vector_2" />
          <path d={svgPaths.p366e2b00} fill="var(--fill-0, #1A1A1A)" id="Vector (Stroke)_2" />
          <path d={svgPaths.p251d4f00} fill="var(--fill-0, #443DEB)" id="Vector_3" />
          <path d={svgPaths.p7785100} fill="var(--fill-0, #1A1A1A)" id="Vector (Stroke)_3" />
          <path d={svgPaths.p99a8d80} fill="var(--fill-0, #443DEB)" id="Vector_4" />
          <path d={svgPaths.p27a2f680} fill="var(--fill-0, #1A1A1A)" id="Vector (Stroke)_4" />
          <path d={svgPaths.pbc19680} fill="var(--fill-0, #443DEB)" id="Vector_5" />
          <path d={svgPaths.p14b5040} fill="var(--fill-0, #1A1A1A)" id="Vector (Stroke)_5" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-0">
      <Svg />
      <Eyes />
      <div className="absolute inset-[61.85%_63.85%_22.89%_22.97%]" data-name="Mouth/ Smile Lg">
        <div className="absolute inset-[28.37%_-4.41%]" data-name="Vector">
          <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 17.2712 6.86542">
            <path d={svgPaths.p357b4400} fill="var(--fill-0, #1A1A1A)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[15.4%_20.46%_47.21%_30.31%]" data-name="Detail Fill">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 59.2511 38.8835">
          <path d={svgPaths.p31187800} fill="var(--fill-0, #4D49FC)" fillOpacity="0.9" id="Detail Fill" />
        </svg>
      </div>
      <div className="absolute inset-[15.4%_18.92%_45.43%_28.77%]" data-name="Detail Outline">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 62.9543 40.7351">
          <path d={svgPaths.p37d22a00} fill="var(--fill-0, #1A1A1A)" id="Detail Outline" />
        </svg>
      </div>
      <Topping />
    </div>
  );
}

export default function Group1() {
  return (
    <div className="relative size-full">
      <Group />
    </div>
  );
}