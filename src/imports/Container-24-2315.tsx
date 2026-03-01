import svgPaths from "./svg-dul3r48iip";

function Container2() {
  return (
    <div className="relative rounded-[17586600px] shrink-0 size-[21.997px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.524px] border-black border-solid inset-0 pointer-events-none rounded-[17586600px]" />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute h-[9.999px] left-0 top-0 w-[58.939px]" data-name="Text">
      <p className="absolute font-['Noto_Sans_SC:Bold',sans-serif] font-bold leading-[10px] left-0 text-[#140000] text-[10px] top-[-1.1px]">NO.</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute h-[9.999px] left-0 top-[10px] w-[58.939px]" data-name="Text">
      <p className="absolute font-['Noto_Sans_SC:Bold',sans-serif] font-bold leading-[10px] left-0 text-[#140000] text-[10px] top-[-1.1px]">0000000001</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[19.999px] relative shrink-0 w-[58.939px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text />
        <Text1 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex gap-[5.995px] h-[21.997px] items-center left-[14px] top-[14px] w-[86.931px]" data-name="Container">
      <Container2 />
      <Container3 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[24.003px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Noto_Sans_SC:Bold',sans-serif] font-bold leading-[24px] left-0 text-[20px] text-white top-[-2.62px]">#审美极佳</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[24.003px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Noto_Sans_SC:Bold',sans-serif] font-bold leading-[24px] left-0 text-[20px] text-white top-[-2.62px]">#感性敏锐</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col h-[48.006px] items-start left-[14px] top-[59px] w-[91.779px]" data-name="Container">
      <Paragraph />
      <Paragraph1 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#9164ff] relative size-full" data-name="Container">
      <Container1 />
      <div className="absolute h-[44.45px] left-[38px] top-[71px] w-[107.999px]" data-name="Union">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 107.999 44.4499">
          <path d={svgPaths.p17f31b80} fill="var(--fill-0, white)" id="Union" opacity="0.3" />
        </svg>
      </div>
      <Container4 />
    </div>
  );
}