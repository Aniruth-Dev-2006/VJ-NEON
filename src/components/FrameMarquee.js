export default function FrameMarquee() {
  const text = "⚡ CUSTOM NEON ⚡ FREE SHIPPING ⚡ 1 YEAR WARRANTY ⚡ FAST DELIVERY ⚡ PREMIUM QUALITY ";
  const repeatedText = text.repeat(10);
  
  return (
    <>
      <div className="marquee marquee-top">
        <div className="marquee-content">{repeatedText}</div>
      </div>
      <div className="marquee marquee-bottom">
        <div className="marquee-content reverse">{repeatedText}</div>
      </div>
      <div className="marquee marquee-left">
        <div className="marquee-content vertical">{repeatedText}</div>
      </div>
      <div className="marquee marquee-right">
        <div className="marquee-content vertical reverse">{repeatedText}</div>
      </div>
    </>
  );
}
