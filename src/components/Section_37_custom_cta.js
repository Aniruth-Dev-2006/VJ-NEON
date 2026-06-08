
export default function Section_37_custom_cta() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `<div id="shopify-section-custom-cta" class="shopify-section">

<style data-shopify>
  .custom_page_cta{position: fixed;
  top:250px;
  right:20px;
  z-index: 9999999999;}
</style>
</div>
    
      <script>
      document.addEventListener("DOMContentLoaded", () => {
      
        const images = [
          ...document.querySelectorAll("img[src]"),
          ...document.querySelectorAll("img[data-src]")
        ];
      
        // Skip tiny icons (don’t preload logos, icons, small thumbs)
        const filteredImages = images.filter(img => img.width >= 250);
      
        const preloadImage = (img) => {
          const url = img.getAttribute("src") || img.getAttribute("data-src");
          if (!url) return;
      
          // Do NOT preload SVGs
          if (url.endsWith(".svg")) return;
      
          // Prevent duplicate preloads
          if (document.head.querySelector(\`link[href="\${url}"]\`)) return;
      
          const link = document.createElement("link");
          link.rel = "preload";
          link.as = "image";
          link.href = url;
          document.head.appendChild(link);
      
          console.log("Smart preloading:", url);
        };
      
        // Setup Smart Observer
        const observerOptions = {
          root: null,
          rootMargin: "1200px 0px 1200px 0px", // preload when user is NEAR the image
          threshold: 0.01
        };
      
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              preloadImage(entry.target);
      
              // Once preloaded, stop observing
              observer.unobserve(entry.target);
            }
          });
        }, observerOptions);
      
        // Observe every filtered image
        filteredImages.forEach(img => observer.observe(img));
      
      });
      </script>
         

  <script>
function loadApps(){
  if(window.appsLoaded) return;
  window.appsLoaded = true;
}

['scroll','click','mousemove','touchstart'].forEach(e=>{
  window.addEventListener(e, loadApps, {once:true});
});

setTimeout(loadApps, 4000);
</script>
  <div id="shopify-block-ASll2UjJublJubmFRW__10004392781266402770" class="shopify-block shopify-app-block"><div class="sign-customiser-embed-block">
  <script>
      var signCustomiserEmbedScript = document.querySelector('.sign-customiser-embed-block');
      if (window.__SignCustomiserThemeBlock__ && signCustomiserEmbedScript) {
        signCustomiserEmbedScript.remove();
      }
  </script>

  <!-- BEGIN app snippet: neon-customiser-modules -->
<link rel="stylesheet" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-CF9D2Jio.css" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-2Sz2fmkO.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-CaYymffa2.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-B0p9OkcX.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-BOTXuj0M.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-BV0aCV9o.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-BYEu1Akf.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-B_ARqQi5.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-Bd0K__5q.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-BdfKIk8R.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-BgT9xwx3.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-BiF6QFJ5.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-BkV4tWRI.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-CBIDDQrJ.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-CLrOc7De2.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-Ci1gVaPc.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-CzMhr1xj.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-D6xpizBP.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-DClpwhpl.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-DGsQC0NA.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-DIck1XsW2.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-DMRHBm0W2.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-DQ6pWxpp.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-Dc0ijhCM.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-Dgg_nQ5L.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-DwXo3FKv.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-Eg9bmzej.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-R4aE4W3W.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-_blUKzJU.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-jcBQNJdD.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-mMUmiJHT2.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-vk8vG_cQ2.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/spc-yFhPz_Fk.js" />
<link rel="modulepreload" href="https://cdn.shopify.com/extensions/019e963f-b31f-7f27-ab78-766ce8e757a4/sign-customiser-833/assets/sign-customiser-C-1G3jqd.js" />
<!-- END app snippet -->

  <!-- BEGIN app snippet: neon-customiser-vars -->

<script>
  window.neonCustomiser = window.neonCustomiser || {};
  window.neonCustomiser.moneyFormat = "\${{amount}}";

  
  window.neonCustomiser.rtl = false;
  window.neonCustomiser.scrollOrder = false;
  window.neonCustomiser.priceBoxOption = "bottom";
  window.neonCustomiser.frameHeight = 88;
  window.neonCustomiser.heightReduction = 0;
  window.neonCustomiser.heightReductionMobile = 250;
  window.neonCustomiser.initialScreen = "VISUALISER";
  
  window.neonCustomiser.embed = true;
  
</script>
<!-- END app snippet -->
</div>


</div><div id="shopify-block-AMm5GZlN5KzdSZ3JWT__12608439564960700138" class="shopify-block shopify-app-block"><div id="sezzle-widget-embed-block-error"></div>
<style>
  .sezzle-shopify-info-button .sezzle-button-text {
    

    

    
}
</style>
<script>
    

    
        const embedWidgetRendererScript = document.createElement("script");
        embedWidgetRendererScript.type = "text/javascript";
        embedWidgetRendererScript.src = "https://cdn.shopify.com/extensions/019ddf0c-fbfc-7dee-bd1f-246ed7544ccc/sezzle-widget-7a736ff3/assets/widget-renderer.min.js";
        embedWidgetRendererScript.onload = function() {
          new WidgetRenderer({
              merchantUUID: "91fff8d3-ed39-4374-b4ce-3523d451bf07",
              blockType: "embed"
          }).init();
        };
        document.head.appendChild(embedWidgetRendererScript);
    
  </script>

</div><div id="shopify-block-AeXdFL3NiTloxRjRUY__14952540001915115444" class="shopify-block shopify-app-block">




<link id="upcart-stylesheet" rel="preload" href="https://cdn.shopify.com/extensions/019e8a1f-fade-778a-9838-26e2b0f384a0/upcart-2-399/assets/upcart-stylesheet.css" as="style" onload="this.onload=null;this.rel='stylesheet'">



  


<script>
  
  function b64DecodeUnicode(str) {
    try {
        return decodeURIComponent(
        atob(str)
            .split('')
            .map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            })
            .join(''),
        );
    } catch {
        return str;
    }
  }
</script>


<script>
(function() {
    window.upcartSettings = {};
    window.upcartSettings.upcartSettings = {};
    window.upcartSettings.upcartEditorSettings = {};
    window.upcartSettings.stickyCartButtonEditorSettings = {};

    
    
    
    let val;

    val = b64DecodeUnicode("cmlnaHQ=");
    if (val === '') {
        val = b64DecodeUnicode("cmlnaHQ=");
    }
    window.upcartSettings.upcartSettings.cartPosition = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.disableSticky = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.openOnAddToCart = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.redirectToCart = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.enableCartSkeletons = val;

    val = b64DecodeUnicode("eyJjYXJ0VGl0bGUiOiJZb3VyIGNhcnQg4oCiIHt7Y2FydF9xdWFudGl0eX19IEl0ZW0ocykiLCJjaGVja291dCI6IkNoZWNrb3V0IHwge3t0b3RhbF9wcmljZX19IiwiYWRkVGV4dCI6IkFkZCIsImVtcHR5Q2FydCI6IllvdXIgY2FydCBpcyBlbXB0eSIsImRpc2NvdW50U2F2aW5ncyI6IlNhdmUiLCJjb250aW51ZVNob3BwaW5nIjoiT3IgQ29udGludWUgU2hvcHBpbmciLCJ0b3RhbFNhdmluZ3MiOiJUb3RhbCBEaXNjb3VudCIsInN1YnRvdGFsIjoiU3VidG90YWwifQ==");
    if (val === '') {
        val = b64DecodeUnicode("eyJjYXJ0VGl0bGUiOiJDYXJ0IOKAoiB7e2NhcnRfcXVhbnRpdHl9fSIsImNoZWNrb3V0IjoiQ2hlY2tvdXQg4oCiIHt7dG90YWxfcHJpY2V9fSIsImFkZFRleHQiOiJBZGQiLCJlbXB0eUNhcnQiOiJZb3VyIGNhcnQgaXMgZW1wdHkiLCJkaXNjb3VudFNhdmluZ3MiOiJTYXZlIiwiY29udGludWVTaG9wcGluZyI6Ik9yIGNvbnRpbnVlIHNob3BwaW5nIiwidG90YWxTYXZpbmdzIjoiRGlzY291bnRzIiwic3VidG90YWwiOiJTdWJ0b3RhbCIsImJ1bmRsZUhpZGVTaW5ndWxhckl0ZW1UZXh0IjoiSGlkZSAxIGl0ZW0iLCJidW5kbGVTaG93U2luZ3VsYXJJdGVtVGV4dCI6IlNob3cgMSBpdGVtIiwiYnVuZGxlSGlkZU11bHRpcGxlSXRlbXNUZXh0IjoiSGlkZSB7TlVNQkVSX09GX0lURU1TfSBpdGVtcyIsImJ1bmRsZVNob3dNdWx0aXBsZUl0ZW1zVGV4dCI6IlNob3cge05VTUJFUl9PRl9JVEVNU30gaXRlbXMifQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.translations = val;

    val = b64DecodeUnicode("eyJhYm92ZUZvb3RlciI6IiIsImFib3ZlSGVhZGVyIjoiIiwiYmVsb3dIZWFkZXIiOiIiLCJiZXR3ZWVuTGluZUl0ZW1zIjoiIiwiYWJvdmVDaGVja291dEJ1dHRvbiI6IiIsImJlbG93Q2hlY2tvdXRCdXR0b24iOiIiLCJib3R0b21PZkNhcnQiOiIiLCJvbkVtcHR5Q2FydCI6IiIsInNjcmlwdHNCZWZvcmVMb2FkIjoiIn0=");
    if (val === '') {
        val = b64DecodeUnicode("eyJhYm92ZUZvb3RlciI6IiIsImFib3ZlSGVhZGVyIjoiIiwiYmVsb3dIZWFkZXIiOiIiLCJiZXR3ZWVuTGluZUl0ZW1zIjoiIiwiYmVsb3dDYXJ0SXRlbXMiOiIiLCJhYm92ZUNoZWNrb3V0QnV0dG9uIjoiIiwiYmVsb3dDaGVja291dEJ1dHRvbiI6IiIsImJvdHRvbU9mQ2FydCI6IiIsIm9uRW1wdHlDYXJ0IjoiIiwic2NyaXB0c0JlZm9yZUxvYWQiOiIifQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.htmlFields = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.automaticDiscount = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.basePriceForDiscount = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.hideSingleUnderscoredProperties = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.showContinueShoppingButton = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.ajaxRaceConditionPrevention = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.htmlFieldForceReRender = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.skipGoogleFonts = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.overrideScrollLocking = val;

    val = b64DecodeUnicode("MTAw");
    if (val === '') {
        val = b64DecodeUnicode("MTAw");
    }
    window.upcartSettings.upcartSettings.trafficAllocationPercent = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.renderCartInShadowDom = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.cartEventTracking = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJvcHRpb24iOiJkZWZhdWx0LXNlbGVjdG9yIiwiY3VzdG9tU2VsZWN0b3IiOiIifQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.openCartButtonSelection = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJvcHRpb24iOiJkZWZhdWx0LXNlbGVjdG9yIiwiY3VzdG9tU2VsZWN0b3IiOiIifQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.addToCartButtonSelection = val;

    val = b64DecodeUnicode("bGluZQ==");
    if (val === '') {
        val = b64DecodeUnicode("bGluZQ==");
    }
    window.upcartSettings.upcartSettings.updateItemIdentifier = val;

    val = b64DecodeUnicode("Knt9");
    if (val === '') {
        val = b64DecodeUnicode("Knt9");
    }
    window.upcartSettings.upcartSettings.customCSS = val;

    val = b64DecodeUnicode("Knt9");
    if (val === '') {
        val = b64DecodeUnicode("Knt9");
    }
    window.upcartSettings.upcartSettings.customStickyCartCSS = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.integrationZapietEnabled = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.integrationYmqEnabled = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJzdGF0dXMiOiJESVNBQkxFRCJ9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.customCartBundleInfo = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("ZGlzY291bnRfb25seQ==");
    }
    window.upcartSettings.upcartSettings.savingsRowBehaviour = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartSettings.activeCartIds = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.cartIsEnabled = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("");
    }
    window.upcartSettings.upcartEditorSettings.cartId = val;

    val = b64DecodeUnicode("eyJmaWVsZHMiOnsiY29tcGFyZUF0UHJpY2UiOnRydWUsImluaGVyaXRGb250cyI6dHJ1ZSwiYmFja2dyb3VuZENvbG9yIjoiI0ZGRkZGRiIsImNhcnRBY2NlbnRDb2xvciI6IiNGMUYxRjEiLCJidXR0b25Db2xvciI6IiNGRjQ1N0MiLCJidXR0b25UZXh0Q29sb3IiOiIjRkZGRkZGIiwiYnV0dG9uVGV4dEhvdmVyQ29sb3IiOiIjRkZGRkZGIiwiY2FydFRleHRDb2xvciI6IiMwMDAwMDAiLCJidXR0b25Sb3VuZGVkQ29ybmVyc1NpemUiOjEwLCJlbmFibGVTdWJ0b3RhbExpbmUiOnRydWUsInN1YnRvdGFsVGV4dENvbG9yIjoiI0ZGNDU3QyIsImNhcnRXaWR0aCI6eyJtb2JpbGUiOiJmdWxsIn19fQ==");
    if (val === '') {
        val = b64DecodeUnicode("eyJmaWVsZHMiOnsiY29tcGFyZUF0UHJpY2UiOnRydWUsImluaGVyaXRGb250cyI6dHJ1ZSwiYmFja2dyb3VuZENvbG9yIjoiI0ZGRkZGRiIsImNhcnRBY2NlbnRDb2xvciI6IiNmNmY2ZjciLCJidXR0b25Db2xvciI6IiMwMDAwMDAiLCJidXR0b25UZXh0Q29sb3IiOiIjRkZGRkZGIiwiYnV0dG9uVGV4dEhvdmVyQ29sb3IiOiIjZTllOWU5IiwiY2FydFRleHRDb2xvciI6IiMwMDAwMDAiLCJidXR0b25Sb3VuZGVkQ29ybmVyc1NpemUiOjAsImVuYWJsZVN1YnRvdGFsTGluZSI6ZmFsc2UsInN1YnRvdGFsVGV4dENvbG9yIjoiIzAwMDAwMCIsImNhcnRXaWR0aCI6eyJkZXNrdG9wIjoiYmFzZSIsIm1vYmlsZSI6ImZ1bGwifX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.settingsModule = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("IzJlYTgxOA==");
    }
    window.upcartSettings.upcartEditorSettings.designSettingsCartSavingsTextColor = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.headerModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.announcementModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.upsellsModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.notesModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.discountCodeModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.trustBadgesModuleVersion = val;

    val = b64DecodeUnicode("Mi4wLjAtY29udHJvbGxlcl90ZW1wbGF0ZV9zZXBhcmF0aW9u");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.rewardsModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.cartItemsModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.addonsModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.cartSummaryModuleVersion = val;

    val = b64DecodeUnicode("MS4wLjA=");
    if (val === '') {
        val = b64DecodeUnicode("MS4wLjA=");
    }
    window.upcartSettings.upcartEditorSettings.expressPayModuleVersion = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.customJsxTemplatesEnabled = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.announcementModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJ1cHNlbGxUaWxlIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJyZWNvbW1lbmRhdGlvblRpbGUiOnsic3JjIjpudWxsLCJjb21waWxlZCI6bnVsbCwiaXNBY3RpdmUiOmZhbHNlfSwic2tlbGV0b24iOnsic3JjIjpudWxsLCJjb21waWxlZCI6bnVsbCwiaXNBY3RpdmUiOmZhbHNlfX0=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendationsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.notesModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.discountModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.trustBadgesModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.triggeredRewardsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJza2VsZXRvbiI6eyJzcmMiOm51bGwsImNvbXBpbGVkIjpudWxsLCJpc0FjdGl2ZSI6ZmFsc2V9LCJwcm9kdWN0VGlsZSI6eyJzcmMiOm51bGwsImNvbXBpbGVkIjpudWxsLCJpc0FjdGl2ZSI6ZmFsc2V9LCJ2YXJpYW50Ijp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInByb3BlcnRpZXMiOnsic3JjIjpudWxsLCJjb21waWxlZCI6bnVsbCwiaXNBY3RpdmUiOmZhbHNlfSwiYnVuZGxlIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInByaWNlIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.cartItemsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.cartSummaryModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJtYWluIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX0sInNrZWxldG9uIjp7InNyYyI6bnVsbCwiY29tcGlsZWQiOm51bGwsImlzQWN0aXZlIjpmYWxzZX19");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.addonsModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJzcmMiOm51bGwsImNvbXBpbGVkIjpudWxsLCJpc0FjdGl2ZSI6ZmFsc2V9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.betweenAnnouncementsAndTieredRewardsCustomTemplate = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJzcmMiOm51bGwsImNvbXBpbGVkIjpudWxsLCJpc0FjdGl2ZSI6ZmFsc2V9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.betweenTieredRewardsAndTriggeredRewardsCustomTemplate = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJhYm92ZUNoZWNrb3V0Q3VzdG9tSnN4VGVtcGxhdGUiOnsic3JjIjpudWxsLCJjb21waWxlZCI6bnVsbCwiaXNBY3RpdmUiOmZhbHNlfX0=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.checkoutModuleCustomJsxTemplates = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("YmFzZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerBorderBottom = val;

    val = b64DecodeUnicode("c21hbGw=");
    if (val === '') {
        val = b64DecodeUnicode("YmFzZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerHeight = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("I2ZmZmZmZjAw");
    }
    window.upcartSettings.upcartEditorSettings.headerBackgroundColor = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJ0eXBlIjoiaW5oZXJpdEhlYWRpbmdTdHlsZXMiLCJoZWFkaW5nTGV2ZWwiOiJoMiJ9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerTitleContent = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("c2lkZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerTitleAlignment = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("dGl0bGVfX2Nsb3NlQnV0dG9u");
    }
    window.upcartSettings.upcartEditorSettings.headerElementArrangement = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJiYXNlIjoiIzAwMDAwMDBjIiwib25Ib3ZlciI6IiMwMDAwMDAxNCJ9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerCloseButtonBackgroundColor = val;

    val = b64DecodeUnicode("eyJiYXNlIjoiIzYzNzM4MSIsIm9uSG92ZXIiOiIjRkY0NTdDIn0=");
    if (val === '') {
        val = b64DecodeUnicode("eyJiYXNlIjoiIzYzNzM4MSIsIm9uSG92ZXIiOm51bGx9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerCloseButtonIconColor = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("c21hbGw=");
    }
    window.upcartSettings.upcartEditorSettings.headerCloseButtonIconSize = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("YmFzZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerCloseButtonIconStrokeWidth = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("bm9uZQ==");
    }
    window.upcartSettings.upcartEditorSettings.headerCloseButtonBorderWidth = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJiYXNlIjoiIzAwMDAwMCIsIm9uSG92ZXIiOm51bGx9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.headerCloseButtonBorderColor = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.announcementModule = val;

    val = b64DecodeUnicode("PHA+V2UgRGVsaXZlciBpbiA2LTkgRGF5cyo8L3A+Cg==");
    if (val === '') {
        val = b64DecodeUnicode("PHA+WW91ciBwcm9kdWN0cyBhcmUgcmVzZXJ2ZWQgZm9yIDxiPntUSU1FUn08L2I+ITwvcD4=");
    }
    window.upcartSettings.upcartEditorSettings.announcementEditor = val;

    val = b64DecodeUnicode("I2Q2ZmZmNg==");
    if (val === '') {
        val = b64DecodeUnicode("I0NERTBFMA==");
    }
    window.upcartSettings.upcartEditorSettings.announcementBackgroundColor = val;

    val = b64DecodeUnicode("dG9w");
    if (val === '') {
        val = b64DecodeUnicode("dG9w");
    }
    window.upcartSettings.upcartEditorSettings.announcementModulePosition = val;

    val = b64DecodeUnicode("I2Q2ZmZmNg==");
    if (val === '') {
        val = b64DecodeUnicode("I0M1RTZGRA==");
    }
    window.upcartSettings.upcartEditorSettings.announcementBorderColor = val;

    val = b64DecodeUnicode("MjU5MjAw");
    if (val === '') {
        val = b64DecodeUnicode("MDA6MDA=");
    }
    window.upcartSettings.upcartEditorSettings.announcementTimer = val;

    val = b64DecodeUnicode("eHNtYWxs");
    if (val === '') {
        val = b64DecodeUnicode("YmFzZQ==");
    }
    window.upcartSettings.upcartEditorSettings.announcementHeight = val;

    val = b64DecodeUnicode("MTQ=");
    if (val === '') {
        val = b64DecodeUnicode("MTU=");
    }
    window.upcartSettings.upcartEditorSettings.announcementTextFontSizePx = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsModule = val;

    val = b64DecodeUnicode("I0UyRTJFMg==");
    if (val === '') {
        val = b64DecodeUnicode("I0UyRTJFMg==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsBarBackgroundColor = val;

    val = b64DecodeUnicode("IzczZjI2YQ==");
    if (val === '') {
        val = b64DecodeUnicode("IzkzRDNGRg==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsBarForegroundColor = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("IzRENDk0OQ==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsTierIconColorComplete = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("IzRENDk0OQ==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsTierIconColorIncomplete = val;

    val = b64DecodeUnicode("Y2FydFRvdGFs");
    if (val === '') {
        val = b64DecodeUnicode("Y2FydFRvdGFs");
    }
    window.upcartSettings.upcartEditorSettings.rewardsBasis = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsProductLinkVisible = val;

    val = b64DecodeUnicode("cHJvZHVjdHNPck9yZGVy");
    if (val === '') {
        val = b64DecodeUnicode("cHJvZHVjdHNPck9yZGVy");
    }
    window.upcartSettings.upcartEditorSettings.rewardsTargetType = val;

    val = b64DecodeUnicode("MTI1");
    if (val === '') {
        val = b64DecodeUnicode("MTI1");
    }
    window.upcartSettings.upcartEditorSettings.rewardsMinAmount = val;

    val = b64DecodeUnicode("PHA+WW914oCZcmUgPGI+e0FNT1VOVH08L2I+IGF3YXkgZnJvbSBmcmVlIHNoaXBwaW5nITwvcD4=");
    if (val === '') {
        val = b64DecodeUnicode("PHA+WW914oCZcmUgPGI+e0FNT1VOVH08L2I+IGF3YXkgZnJvbSBmcmVlIHNoaXBwaW5nITwvcD4=");
    }
    window.upcartSettings.upcartEditorSettings.rewardsEditor = val;

    val = b64DecodeUnicode("PHA+PHN0cm9uZz5Vc2UgQ29kZTogPC9zdHJvbmc+PHNwYW4gc3R5bGU9ImNvbG9yOiByZ2IoMjU1LDY5LDEyNCk7Ij48c3Ryb25nPlNQUklORzIwPC9zdHJvbmc+PC9zcGFuPjxzdHJvbmc+IGZvciA8L3N0cm9uZz48c3BhbiBzdHlsZT0iY29sb3I6IHJnYigyNDUsMTgyLDEwMik7Ij48c3Ryb25nPjIwJSBPRkY8L3N0cm9uZz48L3NwYW4+PC9wPgo=");
    if (val === '') {
        val = b64DecodeUnicode("RnJlZSBzaGlwcGluZyB1bmxvY2tlZCE=");
    }
    window.upcartSettings.upcartEditorSettings.rewardsEditorAfterText = val;

    val = b64DecodeUnicode("PHA+WW914oCZcmUgPGI+e0NPVU5UfTwvYj4gcHJvZHVjdHMgYXdheSBmcm9tIGZyZWUgc2hpcHBpbmchPC9wPg==");
    if (val === '') {
        val = b64DecodeUnicode("PHA+WW914oCZcmUgPGI+e0NPVU5UfTwvYj4gcHJvZHVjdHMgYXdheSBmcm9tIGZyZWUgc2hpcHBpbmchPC9wPg==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsEditorForItemCount = val;

    val = b64DecodeUnicode("NQ==");
    if (val === '') {
        val = b64DecodeUnicode("NQ==");
    }
    window.upcartSettings.upcartEditorSettings.rewardsItemCount = val;

    val = b64DecodeUnicode("eyJ0aWVycyI6W3sidGFyZ2V0VHlwZSI6InNoaXBwaW5nIiwicmV3YXJkRGVzY3JpcHRpb24iOiIiLCJtaW5BbW91bnQiOjk5LCJpdGVtQ291bnQiOiI3IiwidGV4dEJlZm9yZVJlYWNoaW5nRm9yQ2FydFRvdGFsIjoiPHA+QWRkIDxzcGFuIHN0eWxlPVwiY29sb3I6IHJnYigyNTUsNjksMTI0KTtcIj48c3Ryb25nPntBTU9VTlR9PC9zdHJvbmc+PC9zcGFuPiA8c3BhbiBzdHlsZT1cImNvbG9yOiByZ2IoMCwwLDApO1wiPmZvciBGUkVFIFNoaXBwaW5nPC9zcGFuPjwvcD5cbiIsInRleHRCZWZvcmVSZWFjaGluZ0Zvckl0ZW1Db3VudCI6IllvdSdyZSA8Yj57Q09VTlR9PC9iPiBwcm9kdWN0cyBhd2F5IGZyb20gcHJvZHVjdCBfX19fXyIsInByb2R1Y3RzIjpbXSwibWFudWFsRGlzY291bnRDb2RlIjoiIn0seyJ0YXJnZXRUeXBlIjoicHJvZHVjdHNPck9yZGVyIiwicmV3YXJkRGVzY3JpcHRpb24iOiIiLCJtaW5BbW91bnQiOjE1MCwiaXRlbUNvdW50IjoiOSIsInRleHRCZWZvcmVSZWFjaGluZ0ZvckNhcnRUb3RhbCI6IjxwPllvdSdyZSA8c3BhbiBzdHlsZT1cImNvbG9yOiByZ2IoMjU1LDY5LDEyNCk7XCI+PHN0cm9uZz57e2Ftb3VudH19PC9zdHJvbmc+PC9zcGFuPiBhd2F5IGZyb20gPHNwYW4gc3R5bGU9XCJjb2xvcjogcmdiKDI0NCwxODIsMTAyKTtcIj48c3Ryb25nPjIwJSBPRkY8L3N0cm9uZz48L3NwYW4+PC9wPlxuIiwidGV4dEJlZm9yZVJlYWNoaW5nRm9ySXRlbUNvdW50IjoiWW91J3JlIDxiPnt7Y291bnR9fTwvYj4gcHJvZHVjdHMgYXdheSBmcm9tIHByb2R1Y3QgX19fX18iLCJwcm9kdWN0cyI6W119XSwiZ2VvTG9jYXRpb25QcmljaW5nIjpbXSwicmV3YXJkc0F1dG9Db252ZXJ0Q3VycmVuY3kiOnRydWUsInJld2FyZHNHZW9Mb2NhdGlvbkVuYWJsZWQiOnRydWUsInVzZVByZURpc2NvdW50ZWRUb3RhbCI6dHJ1ZX0=");
    if (val === '') {
        val = b64DecodeUnicode("eyJ0aWVycyI6W10sImdlb0xvY2F0aW9uUHJpY2luZyI6W10sInJld2FyZHNBdXRvQ29udmVydEN1cnJlbmN5IjpmYWxzZSwicmV3YXJkc0dlb0xvY2F0aW9uRW5hYmxlZCI6ZmFsc2UsInVzZVByZURpc2NvdW50ZWRUb3RhbCI6ZmFsc2V9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsTiers = val;

    val = b64DecodeUnicode("W10=");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsTierProducts = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsShowIconWithSingleTier = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsShowOnEmptyCart = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsRemovePreviousProducts = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsFiltering = val;

    val = b64DecodeUnicode("W10=");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsTriggeredRules = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("eyJwcm9kdWN0RGlzY291bnRzIjpmYWxzZSwib3JkZXJEaXNjb3VudHMiOmZhbHNlLCJzaGlwcGluZ0Rpc2NvdW50cyI6ZmFsc2V9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.rewardsTriggeredCombinations = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendationsModule = val;

    val = b64DecodeUnicode("PHAgc3R5bGU9InRleHQtYWxpZ246Y2VudGVyOyI+PHNwYW4gc3R5bGU9ImNvbG9yOiByZ2IoMjU1LDY5LDEyNCk7Ij48c3Ryb25nPkdvdCBhIFRleHQgTmVvbiBTaWduIElkZWE/PC9zdHJvbmc+PC9zcGFuPjwvcD4K");
    if (val === '') {
        val = b64DecodeUnicode("QWRkIHlvdXIgZmF2b3VyaXRlIGl0ZW1zIHRvIHlvdXIgY2FydC4=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsHeaderText = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendationsEnableShopNowButton = val;

    val = b64DecodeUnicode("Q3VzdG9taXplIE5vdyE=");
    if (val === '') {
        val = b64DecodeUnicode("U2hvcCBOb3c=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsShopNowButtonText = val;

    val = b64DecodeUnicode("aHR0cHM6Ly9jcmF6eW5lb24uY29tL3Byb2R1Y3RzL2N1c3RvbS1uZW9uLXNpZ24=");
    if (val === '') {
        val = b64DecodeUnicode("L2NvbGxlY3Rpb25z");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsShopNowButtonURL = val;

    val = b64DecodeUnicode("W3siaWQiOiIxIiwidiI6MSwicmVjb21tZW5kYXRpb24iOnsidHlwZSI6IlByb2R1Y3QiLCJwcm9kdWN0cyI6W119fV0=");
    if (val === '') {
        val = b64DecodeUnicode("W3siaWQiOiIiLCJyZWNvbW1lbmRhdGlvbiI6bnVsbCwidiI6MX1d");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendationItems = val;

    val = b64DecodeUnicode("PHA+WW91IG1pZ2h0IHdhbnQgdG8gZXhwbG9yZTwvcD4K");
    if (val === '') {
        val = b64DecodeUnicode("WW91IG1heSBhbHNvIGxpa2U=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsProductRecommendationsHeaderText = val;

    val = b64DecodeUnicode("MA==");
    if (val === '') {
        val = b64DecodeUnicode("Mw==");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsMaxRecommendationsToShow = val;

    val = b64DecodeUnicode("aG9yaXpvbnRhbA==");
    if (val === '') {
        val = b64DecodeUnicode("dmVydGljYWw=");
    }
    window.upcartSettings.upcartEditorSettings.recommendationsDirection = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsModule = val;

    val = b64DecodeUnicode("aG9yaXpvbnRhbA==");
    if (val === '') {
        val = b64DecodeUnicode("aG9yaXpvbnRhbA==");
    }
    window.upcartSettings.upcartEditorSettings.upsellsDirection = val;

    val = b64DecodeUnicode("WW91J2xsIGxvdmUgdGhlc2U=");
    if (val === '') {
        val = b64DecodeUnicode("WW91J2xsIGxvdmUgdGhlc2U=");
    }
    window.upcartSettings.upcartEditorSettings.upsellsTitle = val;

    val = b64DecodeUnicode("MTA=");
    if (val === '') {
        val = b64DecodeUnicode("MTA=");
    }
    window.upcartSettings.upcartEditorSettings.maximumUpsellsToShow = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsShouldLimit = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsTrigger = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.showUpsellItemsAlreadyInCart = val;

    val = b64DecodeUnicode("W3siX2lkIjoiIiwidHJpZ2dlciI6bnVsbCwidXBzZWxsIjpudWxsfV0=");
    if (val === '') {
        val = b64DecodeUnicode("W3siX2lkIjoiIiwidHJpZ2dlciI6bnVsbCwidXBzZWxsIjpudWxsfV0=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellsItems = val;

    val = b64DecodeUnicode("Ym90dG9t");
    if (val === '') {
        val = b64DecodeUnicode("Ym90dG9t");
    }
    window.upcartSettings.upcartEditorSettings.upsellsModulePosition = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.recommendedUpsells = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.smartVariantMatching = val;

    val = b64DecodeUnicode("cmVsYXRlZA==");
    if (val === '') {
        val = b64DecodeUnicode("cmVsYXRlZA==");
    }
    window.upcartSettings.upcartEditorSettings.upsellRecommendationIntent = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("bm8tcHJvZHVjdHM=");
    }
    window.upcartSettings.upcartEditorSettings.upsellProductReviews = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("KHt7UkVWSUVXX0NPVU5UfX0gcmV2aWV3cyk=");
    }
    window.upcartSettings.upcartEditorSettings.upsellProductReviewsTextTemplate = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("");
    }
    window.upcartSettings.upcartEditorSettings.upsellStrategyId = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.upsellStrategyEnabled = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.addonsModule = val;

    val = b64DecodeUnicode("eyJzaGlwcGluZ1Byb3RlY3Rpb24iOnsiYWN0aXZlIjp0cnVlLCJwcm9kdWN0SGFuZGxlIjoic2hpcHBpbmctcHJvdGVjdGlvbiIsImRlZmF1bHRCZWhhdmlvciI6dHJ1ZSwidGllcnMiOltdLCJ1c2VQcmVEaXNjb3VudGVkVG90YWwiOmZhbHNlfSwicHJvZHVjdEFkZG9uIjp7ImFjdGl2ZSI6ZmFsc2UsInByb2R1Y3RIYW5kbGUiOm51bGwsInByb2R1Y3QiOm51bGwsImRlZmF1bHRCZWhhdmlvciI6ZmFsc2V9fQ==");
    if (val === '') {
        val = b64DecodeUnicode("eyJzaGlwcGluZ1Byb3RlY3Rpb24iOnsiYWN0aXZlIjpmYWxzZSwicHJvZHVjdEhhbmRsZSI6bnVsbCwidGllcnMiOltdLCJ1c2VQcmVEaXNjb3VudGVkVG90YWwiOmZhbHNlfSwicHJvZHVjdEFkZG9uIjp7ImFjdGl2ZSI6ZmFsc2UsInByb2R1Y3RIYW5kbGUiOm51bGwsInByb2R1Y3QiOm51bGx9fQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.addonsField = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.addonsShouldBeCounted = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.enableAddonAttributeKey = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.notesModule = val;

    val = b64DecodeUnicode("PHA+QWRkIHNwZWNpYWwgaW5zdHJ1Y3Rpb25zPC9wPg==");
    if (val === '') {
        val = b64DecodeUnicode("PHA+QWRkIHNwZWNpYWwgaW5zdHJ1Y3Rpb25zPC9wPg==");
    }
    window.upcartSettings.upcartEditorSettings.notesTitle = val;

    val = b64DecodeUnicode("U3BlY2lhbCBpbnN0cnVjdGlvbnMgZm9yIHlvdXIgb3JkZXI=");
    if (val === '') {
        val = b64DecodeUnicode("U3BlY2lhbCBpbnN0cnVjdGlvbnMgZm9yIHlvdXIgb3JkZXI=");
    }
    window.upcartSettings.upcartEditorSettings.notesPlaceholder = val;

    val = b64DecodeUnicode("Ym90dG9tT2ZDYXJ0");
    if (val === '') {
        val = b64DecodeUnicode("Ym90dG9tT2ZDYXJ0");
    }
    window.upcartSettings.upcartEditorSettings.notesPlacement = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.trustBadgesModule = val;

    val = b64DecodeUnicode("eyJ1cmwiOiJodHRwczovL2Nkbi5zaG9waWZ5LmNvbS9zL2ZpbGVzLzEvMDU4Ny83MzUwLzQxODIvZmlsZXMvVXBjYXJ0X1RydXN0X0JhZGdlXzE3NjUyNjg2MzI5MzMucG5nP3Y9MTc2NTI2ODY0MCIsInBvc2l0aW9uIjoiYm90dG9tIn0=");
    if (val === '') {
        val = b64DecodeUnicode("eyJ1cmwiOiIiLCJwb3NpdGlvbiI6ImJvdHRvbSJ9");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.trustBadges = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.discountCodeModule = val;

    val = b64DecodeUnicode("VHlwZSBEaXNjb3VudCBDb2RlIEhlcmU=");
    if (val === '') {
        val = b64DecodeUnicode("RGlzY291bnQgY29kZQ==");
    }
    window.upcartSettings.upcartEditorSettings.discountCodePlaceholder = val;

    val = b64DecodeUnicode("QXBwbHkgTm93");
    if (val === '') {
        val = b64DecodeUnicode("QXBwbHk=");
    }
    window.upcartSettings.upcartEditorSettings.discountCodeButtonText = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesModule = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesPreventDowngrades = val;

    val = b64DecodeUnicode("VXBncmFkZSB0byB7e3NlbGxpbmdfcGxhbl9ncm91cF9uYW1lfX0=");
    if (val === '') {
        val = b64DecodeUnicode("VXBncmFkZSB0byB7e3NlbGxpbmdfcGxhbl9ncm91cF9uYW1lfX0=");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesButtonText = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesOptionsTextOverride = val;

    val = b64DecodeUnicode("e3tzZWxsaW5nX3BsYW5fZ3JvdXBfbmFtZX19IC8ge3tzZWxsaW5nX3BsYW5fbmFtZX19");
    if (val === '') {
        val = b64DecodeUnicode("e3tzZWxsaW5nX3BsYW5fZ3JvdXBfbmFtZX19IC8ge3tzZWxsaW5nX3BsYW5fbmFtZX19");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesOptionsText = val;

    val = b64DecodeUnicode("T25lLXRpbWUgcHVyY2hhc2U=");
    if (val === '') {
        val = b64DecodeUnicode("T25lLXRpbWUgcHVyY2hhc2U=");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesOneTimePurchaseText = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("RnVsbCBwcmljZQ==");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesFullPriceText = val;

    val = b64DecodeUnicode("");
    if (val === '') {
        val = b64DecodeUnicode("U3Vic2NyaXB0aW9uIHBsYW5z");
    }
    window.upcartSettings.upcartEditorSettings.subscriptionUpgradesSubscriptionPlansText = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.expressPayModule = val;

    val = b64DecodeUnicode("W10=");
    if (val === '') {
        val = b64DecodeUnicode("W10=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.expressPayEnabledGateways = val;

    val = b64DecodeUnicode("Mg==");
    if (val === '') {
        val = b64DecodeUnicode("MQ==");
    }
    window.upcartSettings.upcartEditorSettings.expressPayVersion = val;

    val = b64DecodeUnicode("eyJmaWVsZHMiOnsic2hvcGlmeUFjY2VsZXJhdGVkQ2hlY2tvdXRCdXR0b25CbG9ja1NpemUiOjQyLCJzaG9waWZ5QWNjZWxlcmF0ZWRDaGVja291dEJ1dHRvbklubGluZVNpemUiOjQyLCJzaG9waWZ5QWNjZWxlcmF0ZWRDaGVja291dElubGluZUFsaWdubWVudCI6ImNlbnRlciIsInNob3BpZnlBY2NlbGVyYXRlZENoZWNrb3V0Um93R2FwIjo4fX0=");
    if (val === '') {
        val = b64DecodeUnicode("eyJmaWVsZHMiOnsic2hvcGlmeUFjY2VsZXJhdGVkQ2hlY2tvdXRCdXR0b25CbG9ja1NpemUiOjQyLCJzaG9waWZ5QWNjZWxlcmF0ZWRDaGVja291dEJ1dHRvbklubGluZVNpemUiOjQyLCJzaG9waWZ5QWNjZWxlcmF0ZWRDaGVja291dElubGluZUFsaWdubWVudCI6ImNlbnRlciIsInNob3BpZnlBY2NlbGVyYXRlZENoZWNrb3V0Um93R2FwIjo4fX0=");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.expressPayAcceleratedCheckoutStyles = val;

    val = b64DecodeUnicode("dHJ1ZQ==");
    if (val === '') {
        val = b64DecodeUnicode("dHJ1ZQ==");
    }
    val = JSON.parse(val);
    window.upcartSettings.upcartEditorSettings.expressPayHideBuyerConsent = val;

    val = b64DecodeUnicode("ZmFsc2U=");
    if (val === '') {
        val = b64DecodeUnicode("ZmFsc2U=");
    }
    val = JSON.parse(val);
    window.upcartSettings.stickyCartButtonEditorSettings.stickyCartButtonIsEnabled = val;

    val = b64DecodeUnicode("IzAwMDAwMA==");
    if (val === '') {
        val = b64DecodeUnicode("IzAwMDAwMA==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.backgroundColor = val;

    val = b64DecodeUnicode("YWxsRGV2aWNlcw==");
    if (val === '') {
        val = b64DecodeUnicode("YWxsRGV2aWNlcw==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.deviceSettings = val;

    val = b64DecodeUnicode("I2ZmZmZmZg==");
    if (val === '') {
        val = b64DecodeUnicode("I2ZmZmZmZg==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.iconColor = val;

    val = b64DecodeUnicode("c3F1YXJlQmFn");
    if (val === '') {
        val = b64DecodeUnicode("c3F1YXJlQmFn");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.iconStyle = val;

    val = b64DecodeUnicode("I2U0MjYyNg==");
    if (val === '') {
        val = b64DecodeUnicode("I2U0MjYyNg==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.quantityBackgroundColor = val;

    val = b64DecodeUnicode("I2ZmZmZmZg==");
    if (val === '') {
        val = b64DecodeUnicode("I2ZmZmZmZg==");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.quantityTextColor = val;

    val = b64DecodeUnicode("Ym90dG9tUmlnaHQ=");
    if (val === '') {
        val = b64DecodeUnicode("Ym90dG9tUmlnaHQ=");
    }
    window.upcartSettings.stickyCartButtonEditorSettings.stickyCartPosition = val;


})();
</script>






<script>
  window.upcartPreloadedCart = {"note":null,"attributes":{},"original_total_price":0,"total_price":0,"total_discount":0,"total_weight":0.0,"item_count":0,"items":[],"requires_shipping":false,"currency":"INR","items_subtotal_price":0,"cart_level_discount_applications":[],"checkout_charge_amount":0};
  window.upcartMoneyFormat = "\${{amount}}";
  window.upcartStorefrontPublicAccessToken = '4808fb5ee39d5b121a659a05fc02294f' || undefined;
  window.upcartClientLocalizationCountry = {
    isoCode: 'US',
    currency: 'CurrencyDrop',
    name: 'India'
  };
  window.upcartMyShopifyDomain = 'neonsignin.myshopify.com';
</script>


<script>
    window.upcart = window.upcart || {};
    window.upcart.customer = { isLoggedIn: false };
  </script><script>
  window.upcartPreloadedCart.items = window.upcartPreloadedCart.items.map((line) => {
    

    return line;
  });
</script>

<div id="upCart"></div>
<div id="upCartStickyButton"></div>

<style id="upCart-customCSS">
  
    *{}
  
</style>


</div><div id="shopify-block-Aajk0TllTV2lJZTdoT__15683396631634586217" class="shopify-block shopify-app-block"><script
  id="chat-button-container"
  data-horizontal-position=bottom_left
  data-vertical-position=lowest
  data-icon=chat_bubble
  data-text=no_text
  data-color=#8b5cf6
  data-secondary-color=#ffffff
  data-ternary-color=#8b5cf6
  
    data-greeting-message=%F0%9F%91%8B+Hello%21+Let+me+know+if+you+have+a+specific+question%2C+or+give+us+an+idea+of+what+you%27re+looking+for+and+we+are+happy+to+help.
  
  data-domain=vjneon.com
  data-shop-domain=vjneon.com
  data-external-identifier=PVXkCYgMN0kpqGGYvjlY6XNBcLApz1q-SYRuZriZygU
  
>
</script>


</div><div id="shopify-block-AVUp3dkJFcTY0UGE1Q__7313114205116804392" class="shopify-block shopify-app-block"><script>
window.srn = {};
window.srn.datastore = {};
window.srn.datastore.installed = true;





if (window.Shopify && window.Shopify.shop) {
  window.srn.datastore.shopify_domain = window.Shopify.shop
} else {
  console.error('SRN: unable to get shop domain')
  window.srn.datastore.shopify_domain = ''
}

function loadPropelJS(url, async = true) {
  let scriptEle = document.createElement("script");

  scriptEle.setAttribute("src", url);
  scriptEle.setAttribute("type", "text/javascript");
  scriptEle.setAttribute("async", async);

  document.body.appendChild(scriptEle);
}

if (
  window.Shopify &&
  window.Shopify.shop &&
  typeof window.Shopify.shop === 'string' &&
  window.Shopify.shop !== 'null' &&
  window.Shopify.shop !== ''
) {
  loadPropelJS("https://cdn.shopify.com/extensions/019e80fc-4364-77ef-a5ad-16705d6676fc/propel-replays-heatmaps-58/assets/propel.js", true)
} else {
  console.error('SRN: unable to load script, shopify domain not found')
}
</script>


</div>

    <div style="background: #000; color: #fff; padding: 20px; text-align: center; border-top: 4px solid #8b5cf6; font-weight: bold; border-radius:0;">
        <h2>VJ NEON</h2>
        <p>Location: 55 Pinho Ave, Carteret, NJ 07008, USA</p>
        <p>Contact: +1 (848) 316-8660 | info@vjneons.com</p>
        <p>Core Offer: Custom LED neon signs for homes, businesses, weddings, gaming rooms, cafés, and events.</p>
        <p>Key Differentiators: Premium LED quality, fully custom designs, eco-friendly/energy-saving, fast NJ delivery, long-lasting durability</p>
    </div>
    
` }} />
  );
}
