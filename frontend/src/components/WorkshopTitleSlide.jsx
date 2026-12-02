import { WORKSHOP_NAME } from '../constants/workshopSlides.js';

export default function WorkshopTitleSlide({ workshopName = WORKSHOP_NAME, subtitle }) {
  return (
    <div className="workshop-slide workshop-title-slide">
      <h1 className="workshop-title-main">{workshopName}</h1>
      {subtitle ? <p className="workshop-title-sub">{subtitle}</p> : null}
    </div>
  );
}
