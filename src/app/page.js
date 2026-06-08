import Navbar from '../components/Navbar';
import HeroCarousel from '../components/HeroCarousel';
import CustomizerMockup from '../components/CustomizerMockup';
import ImageSlider from '../components/ImageSlider';

import WhatWillYouCreate from '../components/WhatWillYouCreate';
import OurSellers from '../components/OurSellers';
import AboutAndNewsletter from '../components/AboutAndNewsletter';

import Section_17_template_19713876885686_locations_UjFWjQ from '../components/Section_17_template_19713876885686_locations_UjFWjQ';
import Section_19_template_19713876885686_scrollbar_with_multicolumn_WRNGXA from '../components/Section_19_template_19713876885686_scrollbar_with_multicolumn_WRNGXA';
import Section_23_template_19713876885686_single_scroll_bar_zLmNB8 from '../components/Section_23_template_19713876885686_single_scroll_bar_zLmNB8';
import Section_25_template_19713876885686_certified_reviews_bfCVjp from '../components/Section_25_template_19713876885686_certified_reviews_bfCVjp';
import Section_27_template_19713876885686_new_faq_6tkwLm from '../components/Section_27_template_19713876885686_new_faq_6tkwLm';
import Section_29_template_19713876885686_usp_section_3VazaT from '../components/Section_29_template_19713876885686_usp_section_3VazaT';
import Section_33_sections_19713878229174_footer from '../components/Section_33_sections_19713878229174_footer';
import Section_35_sezzle_widget from '../components/Section_35_sezzle_widget';
import Section_37_custom_cta from '../components/Section_37_custom_cta';
import Section_section_00_pre from '../components/Section_section_00_pre';

export default function Home() {
  return (
    <main style={{ width: '100%', margin: 0, padding: 0, background: '#ffffff', minHeight: '100vh', color: '#333' }}>
      <Navbar />
      <HeroCarousel />
      <CustomizerMockup />
      <ImageSlider />
      
      <WhatWillYouCreate />
      <OurSellers />
      <Section_17_template_19713876885686_locations_UjFWjQ />
      <Section_19_template_19713876885686_scrollbar_with_multicolumn_WRNGXA />
      <Section_23_template_19713876885686_single_scroll_bar_zLmNB8 />
      <Section_25_template_19713876885686_certified_reviews_bfCVjp />
      <Section_27_template_19713876885686_new_faq_6tkwLm />
      <Section_29_template_19713876885686_usp_section_3VazaT />
      <AboutAndNewsletter />
      <Section_33_sections_19713878229174_footer />
      <Section_35_sezzle_widget />
      <Section_37_custom_cta />
      <Section_section_00_pre />
    </main>
  );
}
