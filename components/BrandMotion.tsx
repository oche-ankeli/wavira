export function BrandMotion({ className = '' }: { className?: string }) {
  return <div className={`brand-motion ${className}`} aria-hidden="true">
    <div className="brand-motion-ribbon ribbon-one" />
    <div className="brand-motion-ribbon ribbon-two" />
    <div className="brand-motion-ribbon ribbon-three" />
    <div className="brand-motion-core"><img src="/assets/brand/wavira-icon.svg" alt="" /></div>
    <span className="brand-motion-label label-one">research</span>
    <span className="brand-motion-label label-two">engineer</span>
    <span className="brand-motion-label label-three">build</span>
  </div>
}
