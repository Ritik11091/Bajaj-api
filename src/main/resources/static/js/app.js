document.addEventListener('DOMContentLoaded', () => {
    const jsonInput = document.getElementById('json-input');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = submitBtn.querySelector('.spinner');
    const errorBox = document.getElementById('error-message');
    const copyBtn = document.getElementById('copy-btn');
    
    // Status Elements
    const statusVal = document.getElementById('status-val');
    const statusCard = document.querySelector('.status-card');
    const statusIcon = statusCard.querySelector('.card-icon');
    
    // Value Elements
    const userIdVal = document.getElementById('userid-val');
    const sumVal = document.getElementById('sum-val');
    const concatVal = document.getElementById('concat-val');
    
    // Tags Elements
    const evenTags = document.getElementById('even-tags');
    const oddTags = document.getElementById('odd-tags');
    const alphabetTags = document.getElementById('alphabet-tags');
    const specialTags = document.getElementById('special-tags');
    
    // Accordion Elements
    const accordionToggle = document.getElementById('accordion-toggle');
    const accordionContent = document.getElementById('accordion-content');
    const rawJsonOutput = document.getElementById('raw-json-output');

    // Toast Element
    const toast = document.getElementById('toast');

    let currentResponse = null;

    // Toggle Accordion
    accordionToggle.addEventListener('click', () => {
        accordionToggle.classList.toggle('active');
        accordionContent.classList.toggle('hidden');
    });

    // Copy to Clipboard
    copyBtn.addEventListener('click', () => {
        if (!currentResponse) return;
        navigator.clipboard.writeText(JSON.stringify(currentResponse, null, 2))
            .then(() => {
                showToast('Copied JSON Response!');
            })
            .catch(() => {
                showToast('Failed to copy.');
            });
    });

    // Process Data
    submitBtn.addEventListener('click', async () => {
        // Reset states
        clearError();
        setLoadingState(true);

        const rawValue = jsonInput.value.trim();
        if (!rawValue) {
            showError('Please enter a JSON payload.');
            setLoadingState(false);
            return;
        }

        let parsedJson;
        try {
            parsedJson = JSON.parse(rawValue);
        } catch (e) {
            showError(`Invalid JSON format: ${e.message}`);
            updateStatusUI(false, 'Invalid JSON');
            setLoadingState(false);
            return;
        }

        // Validate payload matches RequestDTO structure {"data": [...]}
        if (!parsedJson || typeof parsedJson !== 'object') {
            showError('Payload must be a JSON object.');
            updateStatusUI(false, 'Invalid Payload');
            setLoadingState(false);
            return;
        }

        if (!('data' in parsedJson)) {
            showError('Missing key "data" in JSON payload.');
            updateStatusUI(false, 'Invalid Payload');
            setLoadingState(false);
            return;
        }

        if (!Array.isArray(parsedJson.data)) {
            showError('"data" must be an array of strings.');
            updateStatusUI(false, 'Invalid Payload');
            setLoadingState(false);
            return;
        }

        try {
            const response = await fetch('/bfhl', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(parsedJson)
            });

            const data = await response.json();
            currentResponse = data;

            if (response.ok && data.is_success) {
                updateUIWithResponse(data);
                updateStatusUI(true, 'Success');
            } else {
                showError(data.message || 'API request processed with errors.');
                updateUIWithErrorResponse(data);
                updateStatusUI(false, 'API Failure');
            }
        } catch (error) {
            showError(`Network/Server error: ${error.message}`);
            updateStatusUI(false, 'Network Error');
        } finally {
            setLoadingState(false);
        }
    });

    function setLoadingState(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            spinner.classList.remove('hidden');
            btnText.textContent = 'Processing...';
        } else {
            submitBtn.disabled = false;
            spinner.classList.add('hidden');
            btnText.textContent = 'Process Data';
        }
    }

    function showError(msg) {
        errorBox.textContent = msg;
        errorBox.classList.remove('hidden');
    }

    function clearError() {
        errorBox.textContent = '';
        errorBox.classList.add('hidden');
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.remove('hidden');
        // Simple trick to reset animation
        toast.style.animation = 'none';
        toast.offsetHeight; // trigger reflow
        toast.style.animation = '';
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }

    function updateStatusUI(isSuccess, text) {
        statusVal.textContent = text;
        
        // Remove old classes
        statusIcon.className = 'card-icon';
        
        if (isSuccess) {
            statusIcon.classList.add('status-success');
            statusIcon.innerHTML = `
                <svg viewBox="0 0 24 24" width="20" height="20">
                    <path fill="none" stroke="currentColor" stroke-width="3" d="M5 13l4 4L19 7"/>
                </svg>
            `;
        } else {
            statusIcon.classList.add('status-error');
            statusIcon.innerHTML = `
                <svg viewBox="0 0 24 24" width="20" height="20">
                    <path fill="none" stroke="currentColor" stroke-width="3" d="M18 6L6 18M6 6l12 12"/>
                </svg>
            `;
        }
    }

    function createTags(container, array) {
        container.innerHTML = '';
        if (!array || array.length === 0) {
            container.innerHTML = '<span class="empty-placeholder">None</span>';
            return;
        }
        array.forEach(item => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = item;
            container.appendChild(span);
        });
    }

    function updateUIWithResponse(data) {
        // Main properties
        userIdVal.textContent = data.user_id || '-';
        sumVal.textContent = data.sum !== undefined ? data.sum : '0';
        concatVal.textContent = data.concat_string || '-';

        // Tag groups
        createTags(evenTags, data.even_numbers);
        createTags(oddTags, data.odd_numbers);
        createTags(alphabetTags, data.alphabets);
        createTags(specialTags, data.special_characters);

        // Raw output
        rawJsonOutput.textContent = JSON.stringify(data, null, 2);
        copyBtn.classList.remove('hidden');
    }

    function updateUIWithErrorResponse(data) {
        userIdVal.textContent = '-';
        sumVal.textContent = '0';
        concatVal.textContent = '-';
        evenTags.innerHTML = '<span class="empty-placeholder">None</span>';
        oddTags.innerHTML = '<span class="empty-placeholder">None</span>';
        alphabetTags.innerHTML = '<span class="empty-placeholder">None</span>';
        specialTags.innerHTML = '<span class="empty-placeholder">None</span>';
        
        rawJsonOutput.textContent = JSON.stringify(data, null, 2);
        copyBtn.classList.remove('hidden');
    }
});
