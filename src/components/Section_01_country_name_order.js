
export default function Section_01_country_name_order() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `<div id="shopify-section-country-name-order" class="shopify-section">


<style data-shopify>
.custom_header_icons .country_order{display:flex;flex-direction: column;}

.custom_header_icons .country_order .united_states{order: 1; }
.custom_header_icons .country_order .united_kingdom{order: 2; }
.custom_header_icons .country_order .canada{order: 3; }
.custom_header_icons .country_order .australia{order: 4; }
.custom_header_icons .country_order .netherlands{order: 5; }
</style>
</div>
    <a class="skip-to-content-link button visually-hidden" href="index.html#MainContent">
      Skip to content
    </a>

<link href="/cdn/shop/t/117/assets/quantity-popover.css@v=129068967981937647381777636635.css" rel="stylesheet" type="text/css" media="all" />
<link href="/cdn/shop/t/117/assets/component-card.css@v=118821840535051482121778047420.css" rel="stylesheet" type="text/css" media="all" />

<script src="/cdn/shop/t/117/assets/cart.js@v=16504334311636728621777889938" defer="defer"></script>
<script src="/cdn/shop/t/117/assets/quantity-popover.js@v=987015268078116491777636635" defer="defer"></script>

<style>
  .drawer {
    visibility: hidden;
  }
</style>

<cart-drawer class="cart_drawer_wrapper drawer is-empty">
  <div id="CartDrawer" class="cart-drawer">
    <div id="CartDrawer-Overlay" class="cart-drawer__overlay"></div>
    <div
      class="cart_drawer drawer__inner gradient color-"
      role="dialog"
      aria-modal="true"
      aria-label="Your cart"
      tabindex="-1"
    ><div class="drawer__inner-empty">
          <div class="cart-drawer__warnings center">
            <div class="cart-drawer__empty-content">
              <h2 class="cart__empty-text">Your cart is empty</h2>
              <button
                class="drawer__close"
                type="button"
                onclick="this.closest('cart-drawer').close()"
                aria-label="Close"
              >
                <span class="svg-wrapper"><svg xmlns="http://www.w3.org/2000/svg" fill="none" class="icon icon-close" viewBox="0 0 18 17"><path fill="currentColor" d="M.865 15.978a.5.5 0 0 0 .707.707l7.433-7.431 7.579 7.282a.501.501 0 0 0 .846-.37.5.5 0 0 0-.153-.351L9.712 8.546l7.417-7.416a.5.5 0 1 0-.707-.708L8.991 7.853 1.413.573a.5.5 0 1 0-.693.72l7.563 7.268z"/></svg>
</span>
              </button>
              <a href="/collections/all" class="button">
                Continue shopping
              </a><p class="cart__login-title h3">Have an account?</p>
                <p class="cart__login-paragraph">
                  <a href="/account/login" class="link underlined-link">Log in</a> to check out faster.
                </p></div>
          </div></div><div class="drawer_header drawer__header">
        <h2 class="drawer__heading">Your cart</h2>
        <button
          id="close_drawer"
          class="drawer__close"
          type="button"
          onclick="this.closest('cart-drawer').close()"
          aria-label="Close"
        >
          <span class="svg-wrapper"><svg xmlns="http://www.w3.org/2000/svg" fill="none" class="icon icon-close" viewBox="0 0 18 17"><path fill="currentColor" d="M.865 15.978a.5.5 0 0 0 .707.707l7.433-7.431 7.579 7.282a.501.501 0 0 0 .846-.37.5.5 0 0 0-.153-.351L9.712 8.546l7.417-7.416a.5.5 0 1 0-.707-.708L8.991 7.853 1.413.573a.5.5 0 1 0-.693.72l7.563 7.268z"/></svg>
</span>
        </button>
      </div>
      <cart-drawer-items
        
          class=" is-empty"
        
      >
        <form
          action="/cart"
          id="CartDrawer-Form"
          class="cart__contents cart-drawer__form"
          method="post"
        >
          <div id="CartDrawer-CartItems" class="drawer__contents js-contents"><p id="CartDrawer-LiveRegionText" class="visually-hidden" role="status"></p>
            <p id="CartDrawer-LineItemStatus" class="visually-hidden" aria-hidden="true" role="status">
              Loading...
            </p>
          </div>
          <div id="CartDrawer-CartErrors" role="alert"></div>
        </form>
      </cart-drawer-items>
      <div class="drawer_footer drawer__footer"><!-- Start blocks -->
        <!-- Subtotals -->

        <div class="cart-drawer__footer" >
          
<div class="cart_discount_wrapper"><div class="coupon_search form manual-code">
      <input type="text" id="manual-code" class="input" placeholder="Discount Code">
      <button id="apply-manual" class="button button--secondary">Apply Now</button>
      <p id="manual-coupon-result" style="margin-top:5px;"></p>
    </div><script>
      document.addEventListener("DOMContentLoaded", function() {
        const codes  = ["GAME20","GET15","GET10"];
        const types  = ["25%","15%","10%"];
        const values = [175,150,99];
      
        let discountMsg = null;
        let estimatedTotalElem = null;
        let loader = null;
        let manualInput = null;
        let checkoutBtnSpan = null;
        let defaultDiscountHTML = "";
        let lastCartSubtotal = null;
      
        // Toast container
        const toastContainer = document.createElement('div');
        document.body.appendChild(toastContainer);
      
        function showToast(message, type = "success") {
          let toast = document.createElement("div");
          toast.className = "custom-toast";
          toast.innerText = message;
      
          // style
          toast.style.position = "fixed";
          toast.style.top = "20px";
          toast.style.right = "20px";
          toast.style.padding = "12px 20px";
          toast.style.borderRadius = "6px";
          toast.style.color = "#fff";
          toast.style.fontSize = "14px";
          toast.style.fontWeight = "500";
          toast.style.zIndex = "9999";
          toast.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
          toast.style.transition = "opacity 0.5s ease";
      
          if (type === "success") {
            toast.style.backgroundColor = "#28a745"; // green
          } else if (type === "error" || type === "invalid" || type === "removed") {
            toast.style.backgroundColor = "#dc3545"; // red
          } else {
            toast.style.backgroundColor = "#6c757d"; // gray fallback
          }
      
          document.body.appendChild(toast);
      
          setTimeout(() => {
            toast.style.opacity = "0";
            setTimeout(() => toast.remove(), 500);
          }, 2500);
        }
      
        function refreshRefs() {
          discountMsg = document.getElementById("selected-discount");
          estimatedTotalElem = document.getElementById("estimated-total-final");
          loader = document.getElementById("discount-loader");
          manualInput = document.getElementById("manual-code");
          checkoutBtnSpan = document.querySelector("#custom-checkout-btn span:nth-child(2)");
          defaultDiscountHTML = discountMsg ? discountMsg.innerHTML : "";
        }
      
        function formatMoney(cents) {
          return "\$" + (cents / 100).toFixed(2);
        }
      
        function updateEstimatedTotal(newTotalCents) {
          const formatted = formatMoney(newTotalCents);
          if (estimatedTotalElem) estimatedTotalElem.textContent = formatted;
          if (checkoutBtnSpan) checkoutBtnSpan.textContent = formatted;
        }
      
        async function getSubtotal() {
          try {
            const response = await fetch('/cart.js', { credentials: 'same-origin' });
            const cart = await response.json();
            return cart.total_price;
          } catch (err) {
            console.error('getSubtotal error', err);
            return null;
          }
        }
      
        async function applyDiscount(code, type = null, value = null, manual = false) {
          refreshRefs();
          if (loader) loader.style.display = "inline";
          if (discountMsg) {
            discountMsg.innerHTML = \`<span>Save 0%</span> <strong>₹0.00</strong>\`;
          }
      
          const subtotal = await getSubtotal();
          if (subtotal === null) {
            if (loader) loader.style.display = "none";
            return;
          }
      
          let discountAmount = 0;
          if (type && value !== null) {
            const numericValue = parseFloat(value);
            if (!isNaN(numericValue)) {
              discountAmount = (type === "percentage")
                ? Math.round(subtotal * numericValue / 100)
                : Math.round(numericValue * 100);
            }
          }
      
          if (discountAmount > subtotal) discountAmount = subtotal;
          const newTotal = subtotal - discountAmount;
      
          const discountPercentage = subtotal > 0
            ? Math.round((discountAmount / subtotal) * 100)
            : 0;
      
          if (discountMsg) {
            if (discountAmount > 0) {
              discountMsg.innerHTML = \`<span>Save \${discountPercentage}%</span> <strong>\${formatMoney(discountAmount)}</strong>\`;
              //showToast(\`Coupon "\${code}" applied successfully!\`, "success");
            } else {
              discountMsg.innerHTML = \`<span>Save 0%</span> <strong>₹0.00</strong>\`;
            }
          }
      
          updateEstimatedTotal(newTotal);
      
          if (manual) {
            if (codes.indexOf(code) === -1) clearAllHighlights();
          } else {
            highlightSelected(code);
          }
      
          localStorage.setItem("selectedDiscount", code);
          lastCartSubtotal = subtotal;
          if (loader) loader.style.display = "none";
        }
      
        function clearAllHighlights() {
          document.querySelectorAll(".coupon_btn").forEach(btn => {
            btn.classList.remove("active_coupon");
            const removeLink = btn.querySelector(".remove_coupon");
            if (removeLink) removeLink.remove();
          });
        }
      
        function highlightSelected(code) {
          refreshRefs();
          clearAllHighlights();
          const index = codes.indexOf(code);
          if (index >= 0) {
            const btn = document.querySelector(\`.coupon_btn[data-index="\${index}"]\`);
            if (!btn) return;
      
            btn.classList.add("active_coupon");
      
            const removeLink = document.createElement("a");
            removeLink.href = "javascript:void(0)";
            removeLink.className = "remove_coupon";
            removeLink.innerHTML = \`
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"
                viewBox="0 0 20 20" fill="currentColor" style="vertical-align: middle;">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 
                  8.586l4.293-4.293a1 1 0 111.414 
                  1.414L11.414 10l4.293 4.293a1 1 0 
                  01-1.414 1.414L10 11.414l-4.293 
                  4.293a1 1 0 01-1.414-1.414L8.586 
                  10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
              </svg>\`;
      
            btn.appendChild(removeLink);
      
            removeLink.addEventListener("click", async function(e) {
              e.stopPropagation();
              localStorage.removeItem("selectedDiscount");
              if (manualInput) manualInput.value = "";
              btn.classList.remove("active_coupon");
              removeLink.remove();
      
              const subtotal = await getSubtotal();
              if (subtotal !== null) {
                updateEstimatedTotal(subtotal);
                lastCartSubtotal = subtotal;
              }
              if (discountMsg) discountMsg.innerHTML = \`<span>Save 0%</span> <strong>₹0.00</strong>\`;
              showToast(\`Coupon "\${code}" removed!\`, "removed");
            });
          }
        }
      
        document.addEventListener("click", function(e) {
          const clickedBtn = e.target.closest(".coupon_btn");
          if (clickedBtn) {
            const index = parseInt(clickedBtn.dataset.index);
            if (!isNaN(index)) {
              applyDiscount(codes[index], types[index], values[index]);
            }
            return;
          }
      
          if (e.target.closest("#apply-manual")) {
            refreshRefs();
            const code = manualInput ? manualInput.value.trim() : "";
            if (!code) return;
            const index = codes.indexOf(code);
            if (index >= 0) {
              applyDiscount(codes[index], types[index], values[index], false);
              highlightSelected(codes[index]);
            } else {
              applyDiscount(code, null, null, true);
            }
          }
        });
      
        let debounceTimer;
        document.addEventListener("input", function(e) {
          if (!e.target || !e.target.matches || !e.target.matches('#manual-code')) return;
          refreshRefs();
          clearTimeout(debounceTimer);
          debounceTimer = setTimeout(async () => {
            const code = manualInput ? manualInput.value.trim() : "";
      
            if (!code) {
              if (discountMsg) {
                discountMsg.innerHTML = \`<span>Save 0%</span> <strong>₹0.00</strong>\`;
                showToast("Coupon removed", "removed");
              }
              clearAllHighlights();
              const subtotal = await getSubtotal();
              if (subtotal !== null) {
                updateEstimatedTotal(subtotal);
                lastCartSubtotal = subtotal;
              }
              localStorage.removeItem("selectedDiscount");
              return;
            }
      
            const index = codes.indexOf(code);
            if (index >= 0) {
              applyDiscount(codes[index], types[index], values[index], false);
              highlightSelected(codes[index]);
            } else {
              clearAllHighlights();
              const subtotal = await getSubtotal();
              if (subtotal !== null) updateEstimatedTotal(subtotal);
              lastCartSubtotal = subtotal;
              localStorage.removeItem("selectedDiscount");
              showToast(\`Coupon "\${code}" is invalid!\`, "invalid");
            }
          }, 200);
        });
      
        async function restoreDiscount() {
          refreshRefs();
          if (loader) loader.style.display = "inline";
          const subtotal = await getSubtotal();
          if (subtotal === null) {
            if (loader) loader.style.display = "none";
            return;
          }
          lastCartSubtotal = subtotal;
      
          const savedCode = localStorage.getItem("selectedDiscount");
          if (savedCode) {
            const index = codes.indexOf(savedCode);
            if (index >= 0) {
              await applyDiscount(codes[index], types[index], values[index]);
              highlightSelected(savedCode);
            } else {
              await applyDiscount(savedCode, null, null, true);
            }
          } else {
            updateEstimatedTotal(subtotal);
            if (discountMsg) discountMsg.innerHTML = \`<span>Save 0%</span> <strong>₹0.00</strong>\`;
          }
          if (loader) loader.style.display = "none";
        }
      
        refreshRefs();
        restoreDiscount();
      
        let mutationTimer = null;
        const bodyObserver = new MutationObserver(() => {
          clearTimeout(mutationTimer);
          mutationTimer = setTimeout(async () => {
            const currentSubtotal = await getSubtotal();
            if (currentSubtotal === null) return;
            if (lastCartSubtotal === null || currentSubtotal !== lastCartSubtotal) {
              lastCartSubtotal = currentSubtotal;
              refreshRefs();
              setTimeout(restoreDiscount, 50);
            }
          }, 200);
        });
      
        bodyObserver.observe(document.body, { childList: true, subtree: true });
      });
  </script>
</div>

<div class="cart_total_wrapper">
  
  

  <div class="price_row">
    <label>Total-0 items</label>
    <label id="estimated-total">₹0</label>
  </div>

  <div class="price_row" id="discount-row">
    <label class="discount">Total Discount</label>
    <label class="discount" id="selected-discount">0%</label>
  </div>

  <div class="price_row border_t">
    <label class="total">Subtotal</label>
    <label id="estimated-total-final">₹0</label>
  </div>

  <div class="checkout_btn cart__ctas" >
    <button
      type="submit"
      id="custom-checkout-btn"
      class="cart__checkout-button button"
      name="checkout"
      form="CartDrawer-Form"
      
        disabled
      
    >
      <span>PAY NOW |</span>
      <span>₹0</span>
    </button>
  </div>
</div>

        </div>
      </div>
    </div>
  </div>
</cart-drawer>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    const body = document.body;
    const cartIcon = document.querySelector('#cart-icon-bubble');
    const closeDrawer = document.querySelector('#close_drawer');

    if (cartIcon) {
      cartIcon.addEventListener('click', function () {
        body.classList.add('overflow_hidden');
      });
    }

    if (closeDrawer) {
      closeDrawer.addEventListener('click', function () {
        body.classList.remove('overflow_hidden');
      });
    }
  });
</script>
<script>
  document.addEventListener('click', function (e) {
    if (e.target.classList.contains('qty-plus') || e.target.classList.contains('qty-minus')) {
      let line = e.target.getAttribute('data-line');
      let input = document.querySelector(\`.qty-input[data-line="\${line}"]\`);
      let newQty = parseInt(input.value);

      if (e.target.classList.contains('qty-plus')) {
        newQty++;
      } else if (e.target.classList.contains('qty-minus') && newQty > 1) {
        newQty--;
      }

      updateCart(line, newQty);
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.classList.contains('qty-input')) {
      let line = e.target.getAttribute('data-line');
      let newQty = parseInt(e.target.value);
      if (newQty < 1) newQty = 1;
      updateCart(line, newQty);
    }
  });

  function updateCart(line, quantity) {
    fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ line: line, quantity: quantity }),
    })
      .then((res) => res.json())
      .then((cart) => {
        // reload cart drawer content
        location.reload(); // simple way
        // OR dynamically re-render items if you want AJAX refresh
      });
  }
</script>
<div id="header_group" class="header_group">
      <!-- BEGIN sections: header-group -->
` }} />
  );
}
