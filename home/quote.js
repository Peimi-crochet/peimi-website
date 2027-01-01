(() => {
  const quoteForm=document.getElementById('quoteForm');
  if(quoteForm){
    const productField=document.getElementById('productCategory');
    const sourceCategoryField=quoteForm.querySelector('input[name="source_category"]');
    const pageUrlField=quoteForm.querySelector('input[name="page_url"]');
    const referrerField=quoteForm.querySelector('input[name="referrer_url"]');
    const whatsappField=quoteForm.querySelector('input[name="whatsapp"]');
    const deliveryWindowField=quoteForm.querySelector('input[name="delivery_window"]');
    const statusField=document.getElementById('formStatus');
    const submitButton=quoteForm.querySelector('button[type="submit"]');
    const urlParams=new URLSearchParams(window.location.search);
    const queryCategory=urlParams.get('category');
    let storedCategory='';
    try{
      storedCategory=window.sessionStorage.getItem('peimiQuoteCategory') || '';
      window.sessionStorage.removeItem('peimiQuoteCategory');
    }catch(error){}
    const categoryAliases={
      'Custom Amigurumi':'Crochet Dolls / Amigurumi',
      'Crochet Keychains and Bag Charms':'Custom Mini Keychains & Charms / Gifts',
      'Crochet Car Hanging Ornaments':'Car Charms & Mirror Hangings',
      'Market Hot Crochet Products':'Multiple Categories'
    };
    const requestedCategory=storedCategory || queryCategory || '';
    const normalizedQueryCategory=requestedCategory ? (categoryAliases[requestedCategory] || requestedCategory) : '';
    if(queryCategory){
      urlParams.delete('category');
      const cleanQuery=urlParams.toString();
      const cleanUrl=window.location.pathname+(cleanQuery?'?'+cleanQuery:'')+window.location.hash;
      window.history.replaceState({},document.title,cleanUrl);
    }
    const requestedProductField=quoteForm.querySelector('input[name="requested_product"]');
    const sourceProductPageField=quoteForm.querySelector('input[name="source_product_page"]');
    const productContext=document.getElementById('quoteProductContext');
    const allowedProducts={
      'classic-crochet-bunny':{name:'Classic Crochet Bunny',page:'/dolls/classic-crochet-bunny.html'},
      'emotional-support-turtle':{name:'Emotional Support Crochet Turtle',page:'/emotional-support/crochet-turtle.html'},
      'mixed-flower-bouquet':{name:'Mixed Crochet Flower Bouquet',page:'/bouquets/mixed-flower.html'}
    };
    let requestedProduct=null;
    const clearSample=document.getElementById('clear-sample');
    const quantity=document.getElementById('quote-quantity');
    const quantityLabel=quoteForm.querySelector('label[for="quote-quantity"]');
    const defaultLabel=quantityLabel.textContent;
    function clearProduct(){
      requestedProduct=null;
      productContext.hidden=true;
      productContext.textContent='';
      clearSample.hidden=true;
      quantity.required=true;
      quantityLabel.textContent=defaultLabel;
      syncLeadSource();
    }
    quoteForm.addEventListener('peimi:apply-styles',clearProduct);
    quoteForm.addEventListener('peimi:quote-sent',clearProduct);
    clearSample.addEventListener('click',()=>{clearProduct();productField.focus()});
    try{
      const stored=JSON.parse(window.sessionStorage.getItem('peimiQuoteProduct') || 'null');
      window.sessionStorage.removeItem('peimiQuoteProduct');
      if(stored && Object.prototype.hasOwnProperty.call(allowedProducts,stored.reference)) requestedProduct={reference:stored.reference,...allowedProducts[stored.reference]};
    }catch(error){}
    if(requestedProduct && productContext){productContext.hidden=false;productContext.textContent='Requesting pricing for: '+requestedProduct.name;}
    // A brief from the buyer panel is a draft. Never send it or replace existing input.
    try {
      const draft = JSON.parse(sessionStorage.getItem('peimiBuyerBrief') || 'null');
      sessionStorage.removeItem('peimiBuyerBrief');
      if (draft && window.location.hash === '#contact' && !queryCategory && storedCategory === draft.category &&
          draft.category === normalizedQueryCategory && Date.now() >= draft.time && Date.now()-draft.time < 120000) {
        const note = quoteForm.querySelector('[name="message"]');
        if (note && !note.value && typeof draft.note === 'string') note.value = draft.note.slice(0,500);
        if (deliveryWindowField && !deliveryWindowField.value && /^\d{4}-\d{2}-\d{2}$/.test(draft.date)) {
          deliveryWindowField.value = 'Arrival by ' + draft.date;
        }
      }
    } catch (_) { /* Storage can be disabled. The regular quote form still works. */ }
    const selected=document.getElementById('selected-brief');
    const message=document.getElementById('quote-message');
    const hasSelection=message.value || requestedProduct;
    if (hasSelection && location.hash==='#contact') {
      quoteForm.closest('#contact').classList.add('with-selection');
      function updateBrief(){
        const text=[message.value,deliveryWindowField.value].filter(Boolean).join(' · ');
        selected.querySelector('p').textContent=text;
        selected.hidden=!text;
      }
      updateBrief();
      message.addEventListener('input',updateBrief);
      deliveryWindowField.addEventListener('input',updateBrief);
      quoteForm.addEventListener('peimi:apply-styles',()=>{selected.hidden=true});
      quoteForm.addEventListener('peimi:quote-sent',()=>{selected.hidden=true});
    }
    const originalButtonText=submitButton.textContent;

    const trackEvent=(eventName,params={})=>{
      if(typeof window.peimiTrack==='function'){
        window.peimiTrack(eventName,params);
      }else if(typeof window.gtag==='function'){
        window.gtag('event',eventName,params);
      }
    };

    const setStatus=(message,type='')=>{
      statusField.textContent=message;
      statusField.className='form-status';
      if(type){
        statusField.classList.add(`is-${type}`);
      }
    };

    const syncLeadSource=()=>{
      if(requestedProductField) requestedProductField.value=requestedProduct ? (requestedProduct.sample?'Sample request: ':'')+requestedProduct.name+' ['+requestedProduct.reference+']' : '';
      if(sourceProductPageField) sourceProductPageField.value=requestedProduct ? requestedProduct.page : '';
      if(pageUrlField){
        pageUrlField.value=window.location.href;
      }
      if(referrerField){
        referrerField.value=document.referrer || '';
      }
      if(sourceCategoryField){
        sourceCategoryField.value=productField && productField.value ? productField.value : normalizedQueryCategory;
      }
    };

    if(productField && normalizedQueryCategory){
      const matchingOption=[...productField.options].find(option=>option.value===normalizedQueryCategory);
      if(matchingOption){
        productField.value=matchingOption.value;
      }
    }
    syncLeadSource();

    if(productField){
      productField.addEventListener('change',()=>{
        if(requestedProduct?.sample && requestedProduct.category!==productField.value)clearProduct();
        else syncLeadSource();
      });
    }

    quoteForm.addEventListener('peimi:sample',event=>{
      const x=event.detail;
      if(!window.peimiStyles?.includes(x))return;
      requestedProduct={name:x.name,page:x.url,reference:x.id,category:x.category,sample:true};
      productField.value=x.category;
      productContext.textContent='Sample request · '+x.name+' — Ask for sample cost, timing and shipping.';
      productContext.hidden=false;
      clearSample.hidden=false;
      quantity.required=false;
      quantityLabel.textContent='Estimated bulk quantity (optional for samples)';
      quoteForm.closest('#contact').classList.add('with-selection');
      syncLeadSource();
      setStatus('');
      requestAnimationFrame(()=>{
        quoteForm.closest('.form-wrap').scrollIntoView({block:'start',behavior:'instant'});
        document.getElementById('quote-email').focus({preventScroll:true});
      });
    });
    quoteForm.addEventListener('focusin',()=>{
      syncLeadSource();
      trackEvent('quote_form_start',{
        page_path:window.location.pathname,
        source_category:sourceCategoryField ? sourceCategoryField.value : '',
        selected_category:productField ? productField.value : '',
        product_reference:requestedProduct ? requestedProduct.reference : ''
      });
    },{once:true});

    quoteForm.addEventListener('submit',async event=>{
      event.preventDefault();
      syncLeadSource();
      if(window.localPreview){window.previewQuote();return;}
      setStatus('Sending your wholesale inquiry...');
      submitButton.disabled=true;
      submitButton.textContent='Sending...';
      trackEvent('quote_form_submit_attempt',{
        page_path:window.location.pathname,
        source_category:sourceCategoryField ? sourceCategoryField.value : '',
        selected_category:productField ? productField.value : '',
        product_reference:requestedProduct ? requestedProduct.reference : '',
        has_whatsapp:whatsappField && whatsappField.value.trim() ? 'yes' : 'no',
        has_delivery_window:deliveryWindowField && deliveryWindowField.value.trim() ? 'yes' : 'no'
      });

      try{
        const response=await fetch(quoteForm.action,{
          method:'POST',
          body:new FormData(quoteForm),
          headers:{'Accept':'application/json'}
        });
        const result=await response.json();
        if(!response.ok || !result.success){
          throw new Error(result.message || 'Submission failed');
        }

        trackEvent('quote_form_submit_success',{
          page_path:window.location.pathname,
          source_category:sourceCategoryField ? sourceCategoryField.value : '',
          selected_category:productField ? productField.value : '',
        product_reference:requestedProduct ? requestedProduct.reference : '',
          has_whatsapp:whatsappField && whatsappField.value.trim() ? 'yes' : 'no',
          has_delivery_window:deliveryWindowField && deliveryWindowField.value.trim() ? 'yes' : 'no'
        });
        quoteForm.reset();
        quoteForm.dispatchEvent(new Event('peimi:quote-sent'));
        if(productField && normalizedQueryCategory){
          productField.value=normalizedQueryCategory;
        }
        syncLeadSource();
        setStatus('Thanks. Your inquiry was sent successfully. Please check email or WhatsApp for follow-up.','success');
      }catch(error){
        trackEvent('quote_form_submit_error',{
          page_path:window.location.pathname,
          source_category:sourceCategoryField ? sourceCategoryField.value : '',
          selected_category:productField ? productField.value : '',
        product_reference:requestedProduct ? requestedProduct.reference : '',
          has_whatsapp:whatsappField && whatsappField.value.trim() ? 'yes' : 'no',
          has_delivery_window:deliveryWindowField && deliveryWindowField.value.trim() ? 'yes' : 'no',
          message:error.message
        });
        setStatus('The form could not be sent right now. Please try the WhatsApp button or email link below.','error');
      }finally{
        submitButton.disabled=false;
        submitButton.textContent=originalButtonText;
      }
    });
  }
})();
