const utm_vars = ['utm_campaign', 'utm_content', 'utm_source', 'utm_keyword', 'utm_medium'];

function storeUTMParametersInSession() {
    let search = window.parent ? window.parent.document.location.search : window.location.search;
    if ( search ) {
        const urlParams = new URLSearchParams(search);
        const utmParams = {};
        utm_vars.forEach(param => {
            if (urlParams.has(param)) {
                utmParams[param] = urlParams.get(param);
            }
        });
        if (Object.keys(utmParams).length > 0) {
            sessionStorage.setItem('utmParams', JSON.stringify(utmParams));
        }
    }
}

storeUTMParametersInSession();

window.addEventListener('message', event => {
    if(event.data.type === 'hsFormCallback' && event.data.eventName === 'onFormReady') {
        const utmParams = sessionStorage.getItem('utmParams');
        const storedUTM = utmParams ? JSON.parse(utmParams) : null;
        if ( storedUTM ) {
            let hsFormIframe = document.querySelectorAll(".hs-form-iframe");
            if ( hsFormIframe ) {
                for ( i = 0; i < hsFormIframe.length; i++ ) {
                    let hsFormIframeContent = hsFormIframe[ i ].contentDocument;
                    utm_vars.forEach(param => {
                        if (storedUTM[param]) {
                            let hsFormField = hsFormIframeContent.querySelector('input[name="' + param + '"]');
                            if ( hsFormField ) {
                                hsFormField.value = storedUTM[param];
                                hsFormField.dispatchEvent(new Event('input', { 'bubbles': true }));
                            }
                        }
                    });
                }
            }
            const hsForm = document.querySelectorAll(".hs-form");
            for ( i = 0; i < hsForm.length; i++ ) {
                utm_vars.forEach(param => {
                    if (storedUTM[param]) {
                        let hsFormField = hsForm[i].querySelector('input[name="' + param + '"]');
                        if ( hsFormField ) {
                            hsFormField.value = storedUTM[param];
                            hsFormField.dispatchEvent(new Event('input', { 'bubbles': true }));
                        }
                    }
                });
            }
        }
    }
});
