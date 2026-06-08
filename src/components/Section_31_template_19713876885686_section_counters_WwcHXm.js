
export default function Section_31_template_19713876885686_section_counters_WwcHXm() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `<div id="shopify-section-template--19713876885686__section_counters_WwcHXm" class="shopify-section"><div
  id="section_19713876885686_section_counters_WwcHXm"
  class="counters_section"
>
  <div class="container"><div class="title_row">
        <h2>ABOUT VJ NEON®</h2><p><strong>VJ NEON®</strong> is a premier, UL-listed signage manufacturer specializing in high-quality LED Neon Signs, <a href="/pages/channel-letters" title="Channel Letters">Channel Letters</a>, <a href="/pages/metal-signs" title="Metal Signs">Metal Signs</a>, Neon + UV Prints, Acrylic Signs, and UV-Printed Illuminated Signs. VJ NEON® has grown into a trusted name for signage needs, proudly serving clients globally. We are a U.S.-registered brand with a retail presence in New Jersey and a state-of-the-art manufacturing facility in India. We have skilled craftsmen and technicians dedicated to precision, quality, and prompt delivery. Our mission is to create signage that defines spaces, strengthens brands, and makes lasting impressions.</p>
        
      </div><ul class="counter_row counters"><li>
            <span class="counter" data-target="35000"></span>
            <p>Our Happy Customers</p>
          </li><li>
            <span class="counter" data-target="60000"></span>
            <p>Unique Signs Delivered</p>
          </li><li>
            <span class="counter" data-target="100"></span>
            <p>Craftsmen At Work</p>
          </li><li>
            <span class="counter" data-target="15"></span>
            <p>Years of Expertise</p>
          </li></ul><div class="button_row"><a href="/pages/about-us-crazy-neon">Know More</a></div>  
    
  </div>
</div>
<script>
  document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animateCounter = (counter) => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000;
      const startTime = performance.now();

      const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutCubic(progress);

        const current = Math.floor(easedProgress * target);
        counter.innerText = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reset before playing again
            entry.target.innerText = '0';
            animateCounter(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => {
      observer.observe(counter);
    });
  });
</script>


<style data-shopify>.counters_section{position:relative;}
      .counters_section .container{max-width: 100%;padding:0 8rem;position:relative}
      .counters_section .background_img{width: 100%;margin: 0;}
      .counters_section .background_img picture {display: flex;}
      .counters_section .background_img picture img {display: block;width: 100%border-radius: 0;object-fit: cover;object-position: center;}





        #section_19713876885686_section_counters_WwcHXm {background-image: url('cdn/shop/files/About-Crazy-Neon_70.webp@v=1761723148&width=1600');background-size: cover;background-position: center;background-color: ;
        margin:50px 0 50px 0;
        padding:50px 0 50px 0;
        position: relative;}

        #section_19713876885686_section_counters_WwcHXm:before {
        content: "";
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        opacity: 0.85;
        background: #f2f2f2;
        opacity:0.6
    }

        #section_19713876885686_section_counters_WwcHXm .title_row{display:grid;margin:0;padding:0}
        #section_19713876885686_section_counters_WwcHXm .title_row h2{
            font-size: 30px;
            color: #343434;
            font-weight: bold;
            text-align:  center;
            font-stretch: normal;
            font-style: normal;
            line-height: 1.25;
            letter-spacing: normal;
            margin:0 0 15px 0;
            padding:0
          }
          #section_19713876885686_section_counters_WwcHXm .title_row p{font-size:16px; color: #121212; text-align:  center;letter-spacing: normal;line-height: 1.8; margin:0;;padding:0; }


          #section_19713876885686_section_counters_WwcHXm  .counter_row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          align-items: center;
          justify-content: space-between;gap: 2rem;
          padding: 0;
          margin: 2rem 0 0 0;list-style: none;
      }

      #section_19713876885686_section_counters_WwcHXm  .counter_row li {
          display: block;
          align-items: center;
      }
      #section_19713876885686_section_counters_WwcHXm  .counter_row li span{
        display: block;
        font-size: 3rem;
        color: #383838;
        text-align: center;
        font-weight: 600;
        padding: 0;
        border-radius: 5px;
        }
        #section_19713876885686_section_counters_WwcHXm  .counter_row li p{
        font-size: 1.5rem;
        color: #343434;
        text-align: center;
        font-weight: 600;
        margin: 1.6rem 0 0 0;
        padding: 0;
        }

        #section_19713876885686_section_counters_WwcHXm .counter_row li:{position:relative}        
        #section_19713876885686_section_counters_WwcHXm .counter_row li span:after {content: "+";}

/*
  #section_19713876885686_section_counters_WwcHXm .counter_row li:first-child span {position: relative;}
  #section_19713876885686_section_counters_WwcHXm .counter_row li:first-child span:after {content: "+";}
  #section_19713876885686_section_counters_WwcHXm .counter_row li:last-child span {position: relative;}
  #section_19713876885686_section_counters_WwcHXm .counter_row li:last-child span:after {content: "+";}
*/

  .counters_section .container a{color:#000 ;text-decoration:none}
  .counters_section .container a:hover{text-decoration:underline!important} 
  .counters_section .container .button_row a{transition: all 0.3s ease;
    text-decoration: none;
    border: 1px solid #8b5cf6;
    padding: 11px 35px;
    border-radius: 1rem;
    display: block;
    width: max-content;
    margin: 30px auto 0px;
    font-size: 14px;
    background: #8b5cf6;
    color: #fff;
}
.counters_section .container .button_row a:hover {
    background: transparent;
    color: #000;
    border: 1px solid #000;
}</style></div>
    </main>
    <section id="shopify-section-event-based-footer-strip" class="shopify-section">
    
      
        
      
    
  
    
      
        
      
    
  
  
  
  
  
    
      
    
  
    
      
    
  </section>
    <div class="footer_group">
      <!-- BEGIN sections: footer-group -->
<section id="shopify-section-sections--19713878229174__custom_newsletter_L6hy3J" class="shopify-section shopify-section-group-footer-group section"><div id="section_19713878229174_custom_newsletter_L6hy3J" class="custom_newsletter">
  <div class="container"><div class="title_row">
        <h3>Join VJ NEON® Club</h3>
        <p>Be the first one to hear about our new arrivals and special offers.</p>
      </div><div class="newsletter_form">
      <div class="form_wrapper">
        <form method="post" action="/contact#contact_form" id="contact_form" accept-charset="UTF-8" class="newsletter-form"><input type="hidden" name="form_type" value="customer" /><input type="hidden" name="utf8" value="✓" />
          <input type="hidden" name="contact[tags]" value="newsletter">
          <div
            class="form_element newsletter-form__field-wrapper"
          >
            <div class="field">
              <input
                id="NewsletterForm--sections--19713878229174__custom_newsletter_L6hy3J"
                type="email"
                name="contact[email]"
                class="form_input"
                value=""
                aria-required="true"
                autocorrect="off"
                autocapitalize="off"
                autocomplete="email"
                
                placeholder="Enter  your email"
                required
              >
              <button
                type="submit"
                class=""
                name="commit"
                id="subscribe"
                aria-label="Subscribe"
              >Subscribe Now</button>
            </div></div></form>
      </div>
    </div>
  </div>
</div>



<style data-shopify> 
#section_19713878229174_custom_newsletter_L6hy3J {background: #ffebf1;padding-top: 20px; padding-bottom: 20px; margin-top: 0px; margin-bottom: 50px;}
#section_19713878229174_custom_newsletter_L6hy3J .title_row{display:grid;gap:1rem;margin:0}
#section_19713878229174_custom_newsletter_L6hy3J .title_row h3{
    font-size: 30px;
    color: #333333;
    font-weight: bold;
    text-align:  center;
    font-stretch: normal;
    font-style: normal;
    line-height: normal;
    margin:0;padding:0;
    letter-spacing: normal;
  }
  #section_19713878229174_custom_newsletter_L6hy3J .title_row p{font-size:1.6rem; color: #333333; text-align:  center;letter-spacing: normal;line-height: 1.25; margin:0;padding:0; }


  .custom_newsletter .newsletter_form{display:grid;align-items: center;justify-content: center;margin:3rem 0 0 0}
  .custom_newsletter .newsletter_form h2{font-size: 30px;color:#000;text-align:right;}
  .custom_newsletter .newsletter_form .form_wrapper{}
  .custom_newsletter .newsletter_form .form_wrapper form .form_element{max-width:100%}
  .custom_newsletter .newsletter_form .form_wrapper form .field {position: relative;min-width: 500px;background: #fff;border-radius: 1.5rem;padding: .5rem 1rem;display: grid;align-items: center;justify-content: space-between;grid-template-columns: 2.5fr 1fr;}
  .custom_newsletter .newsletter_form .form_wrapper form {margin: 0;max-width: 100%;}
  .custom_newsletter .newsletter_form .form_wrapper form .field:before {display:none}
  .custom_newsletter .newsletter_form .form_wrapper form .field:after {display:none}
  .custom_newsletter .newsletter_form .form_wrapper form .field input {width: 96%;max-height: 40px;border: none;padding: 0 0 0 .8rem;font-size: 1.3rem;color: #2e2c2c;}
  .custom_newsletter .newsletter_form .form_wrapper form .field .form_input::placeholder{font-size: 1.3rem;color: #a4a4a4;opacity:1}
  .custom_newsletter .newsletter_form .form_wrapper form .field button {position: static;background: #8b5cf6;border:1px solid #8b5cf6;border-radius: 1.5rem;width: 100%;padding: .5rem 1rem;margin:0;color: #fff;text-transform: uppercase;font-size: 1.2rem;font-weight: 500;letter-spacing: 1px;transition: .4s ease;cursor: pointer;}
  .custom_newsletter .newsletter_form .form_wrapper form .field button:hover{background:#fff;color:#8b5cf6;background:#fff;border:1px solid #8b5cf6;}
  .custom_newsletter .newsletter_form .form_wrapper form .field input:focus {box-shadow: none;}
  .custom_newsletter .newsletter_form .form_wrapper form .field label {left: auto;width: 60%;top: 25%;}
  .custom_newsletter .newsletter_form .form_wrapper form .field input.field__input:focus ~ .field__label,
  .custom_newsletter .newsletter_form .form_wrapper form .field input.field__input:not(:placeholder-shown) ~ .field__label {width: auto;left: calc(var(--inputs-border-width) + 2rem);top: calc(0.8rem + var(--inputs-border-width));}


  @media (max-width: 767px) {
    #section_19713878229174_custom_newsletter_L6hy3J .container{padding:0 2rem}
    .custom_newsletter .newsletter_form .form_wrapper form .field{min-width: auto;grid-template-columns: 2.3fr 1.2fr;}
    .custom_newsletter .newsletter_form .form_wrapper form .field button{white-space: pre;}
  }
</style>
</section>` }} />
  );
}
