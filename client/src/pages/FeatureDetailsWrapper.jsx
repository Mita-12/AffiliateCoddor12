import React from 'react';
import { useParams } from 'react-router-dom';
import PageBuilderInfo from './Pagebuilderinfo';
import SliderInfo from './Sliderinfo';
import MailchimpInfo from './Mailchimpinfo';
import { CalendarIcon } from 'lucide-react';
import CalendarInfo from './CalenderInfo';
import CarouselInfo from './CarouselInfo';
import BootstrapInfo from './LearnMore';
import IconsInfo from './Icons';
import HTML5Info from './Html5';
import JQueryInfo from './Jquery';
import CSS3Info from './CSS3Info';
import ValidationInfo from './ValidationInfo';
import FontsInfo from './FontsInfo';

const FeatureDetailsWrapper = () => {
  const { featureId } = useParams();

  switch(featureId) {
    case 'page-builder':
      return <PageBuilderInfo/>;
    case 'slider':
      return <SliderInfo />;
    case 'mailchimp':
      return <MailchimpInfo/>;
      case 'calendar':
        return <CalendarInfo/>
    case 'carousel':
        return <CarouselInfo/>
         case 'bootstrap':
        return <BootstrapInfo/>
          case 'icons':
        return <IconsInfo/>
         case 'html5':
        return <HTML5Info/>
          case 'jquery':
         return <JQueryInfo/>
          case 'css3':
         return <CSS3Info/>
          case 'validation':
         return <ValidationInfo/>
           case 'fonts':
         return <FontsInfo/>
    default:
      return <div>Feature not found</div>;
  }
};

export default FeatureDetailsWrapper;