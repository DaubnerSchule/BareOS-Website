// ===== Image Management =====
const imageSlots = document.querySelectorAll('.image-slot');
let uploadedImages = JSON.parse(localStorage.getItem('uploadedImages') || '{}');

// Initialize image slots
function initImageSlots() {
    imageSlots.forEach(slot => {
        const slotNumber = slot.getAttribute('data-slot');
        const slotContent = slot.querySelector('.slot-content');
        const fileInput = slot.querySelector('.file-input');
        const copyBtn = slot.querySelector('.copy-size-btn');
        const removeBtn = slot.querySelector('.remove-image-btn');

        // Load saved image if exists
        if (uploadedImages[slotNumber]) {
            displayImage(slot, uploadedImages[slotNumber]);
        } else {
            // Show recommended size
            updateRecommendedSize(slot);
        }

        // Click to upload
        slotContent.addEventListener('click', (e) => {
            if (e.target.classList.contains('remove-image-btn')) return;
            fileInput.click();
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file && file.type.startsWith('image/')) {
                handleImageUpload(slot, file);
            }
        });

        // Drag and drop events
        slotContent.addEventListener('dragover', (e) => {
            e.preventDefault();
            slotContent.classList.add('drag-over');
        });

        slotContent.addEventListener('dragleave', () => {
            slotContent.classList.remove('drag-over');
        });

        slotContent.addEventListener('drop', (e) => {
            e.preventDefault();
            slotContent.classList.remove('drag-over');

            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                handleImageUpload(slot, file);
            }
        });

        // Copy size button
        copyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const recommendedSize = getRecommendedSize(slotNumber);
            copyToClipboard(recommendedSize);
        });

        // Remove image button
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeImage(slot);
        });
    });
}

// Handle image upload
function handleImageUpload(slot, file) {
    const slotNumber = slot.getAttribute('data-slot');

    // Create FileReader to read the image
    const reader = new FileReader();

    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const imageData = {
                name: file.name,
                dataUrl: e.target.result,
                size: formatFileSize(file.size),
                width: img.width,
                height: img.height
            };

            // Save to localStorage
            uploadedImages[slotNumber] = imageData;
            localStorage.setItem('uploadedImages', JSON.stringify(uploadedImages));

            // Display the image
            displayImage(slot, imageData);

            showNotification(
                currentLang === 'en'
                    ? `Image uploaded successfully!`
                    : `Bild erfolgreich hochgeladen!`
            );
        };
        img.src = e.target.result;
    };

    reader.readAsDataURL(file);
}

// Display image in slot
function displayImage(slot, imageData) {
    const slotContent = slot.querySelector('.slot-content');
    const placeholder = slot.querySelector('.slot-placeholder');
    const slotImage = slot.querySelector('.slot-image');
    const slotInfo = slot.querySelector('.slot-info');
    const imageName = slot.querySelector('.image-name');
    const imageSize = slot.querySelector('.image-size');

    // Hide placeholder, show image and info
    placeholder.style.display = 'none';
    slotImage.src = imageData.dataUrl;
    slotImage.style.display = 'block';
    slotInfo.style.display = 'block';

    // Update info
    imageName.textContent = `Name: ${imageData.name}`;
    imageSize.textContent = `Size: ${imageData.size} | Dimensions: ${imageData.width}x${imageData.height}px`;

    slotContent.classList.remove('empty');
}

// Remove image from slot
function removeImage(slot) {
    const slotNumber = slot.getAttribute('data-slot');
    const slotContent = slot.querySelector('.slot-content');
    const placeholder = slot.querySelector('.slot-placeholder');
    const slotImage = slot.querySelector('.slot-image');
    const slotInfo = slot.querySelector('.slot-info');

    // Remove from localStorage
    delete uploadedImages[slotNumber];
    localStorage.setItem('uploadedImages', JSON.stringify(uploadedImages));

    // Reset UI
    slotImage.style.display = 'none';
    slotInfo.style.display = 'none';
    placeholder.style.display = 'flex';
    slotContent.classList.add('empty');

    // Show recommended size again
    updateRecommendedSize(slot);

    showNotification(
        currentLang === 'en'
            ? `Image removed successfully!`
            : `Bild erfolgreich entfernt!`
    );
}

// Get recommended size for slot
function getRecommendedSize(slotNumber) {
    const sizes = {
        '1': '1200x600px',
        '2': '800x800px',
        '3': '600x400px',
        '4': '400x300px'
    };
    return sizes[slotNumber] || '800x600px';
}

// Update recommended size display
function updateRecommendedSize(slot) {
    const slotNumber = slot.getAttribute('data-slot');
    const slotSize = slot.querySelector('.slot-size');
    const recommendedSize = getRecommendedSize(slotNumber);

    if (slotSize) {
        slotSize.textContent = currentLang === 'en'
            ? `Recommended: ${recommendedSize}`
            : `Empfohlen: ${recommendedSize}`;
    }
}

// Format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// ===== Credits Management =====
let credits = JSON.parse(localStorage.getItem('credits') || '[]');

function initCreditsManagement() {
    const creditsConfig = document.getElementById('credits-config');
    const addCreditBtn = document.getElementById('add-credit-btn');

    // Load existing credits
    loadCredits();

    // Add credit button
    addCreditBtn.addEventListener('click', addCreditItem);
}

function loadCredits() {
    const creditsConfig = document.getElementById('credits-config');
    creditsConfig.innerHTML = '';

    credits.forEach((credit, index) => {
        addCreditItemToUI(credit, index);
    });
}

function addCreditItem() {
    const newCredit = {
        title: '',
        description: ''
    };

    credits.push(newCredit);
    addCreditItemToUI(newCredit, credits.length - 1);
}

function addCreditItemToUI(credit, index) {
    const creditsConfig = document.getElementById('credits-config');

    const creditItem = document.createElement('div');
    creditItem.className = 'credit-config-item';
    creditItem.dataset.index = index;

    const titleLabel = document.createElement('label');
    titleLabel.textContent = currentLang === 'en' ? 'Title' : 'Titel';
    titleLabel.style.display = 'block';
    titleLabel.style.marginBottom = '0.25rem';
    titleLabel.style.color = 'var(--text-primary)';
    titleLabel.style.fontWeight = '500';

    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.placeholder = currentLang === 'en' ? 'Credit title' : 'Titel der Danksagung';
    titleInput.value = credit.title;
    titleInput.addEventListener('input', (e) => {
        credits[index].title = e.target.value;
    });

    const descLabel = document.createElement('label');
    descLabel.textContent = currentLang === 'en' ? 'Description' : 'Beschreibung';
    descLabel.style.display = 'block';
    descLabel.style.marginBottom = '0.25rem';
    descLabel.style.marginTop = '0.5rem';
    descLabel.style.color = 'var(--text-primary)';
    descLabel.style.fontWeight = '500';

    const descTextarea = document.createElement('textarea');
    descTextarea.placeholder = currentLang === 'en' ? 'Credit description' : 'Beschreibung der Danksagung';
    descTextarea.value = credit.description;
    descTextarea.addEventListener('input', (e) => {
        credits[index].description = e.target.value;
    });

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-credit-btn';
    removeBtn.textContent = currentLang === 'en' ? 'Remove' : 'Entfernen';
    removeBtn.addEventListener('click', () => {
        removeCreditItem(index);
    });

    creditItem.appendChild(titleLabel);
    creditItem.appendChild(titleInput);
    creditItem.appendChild(descLabel);
    creditItem.appendChild(descTextarea);
    creditItem.appendChild(removeBtn);

    creditsConfig.appendChild(creditItem);
}

function removeCreditItem(index) {
    credits.splice(index, 1);
    loadCredits();

    showNotification(
        currentLang === 'en'
            ? `Credit removed!`
            : `Danksagung entfernt!`
    );
}

// ===== Configuration Actions =====
function initConfigActions() {
    const saveBtn = document.getElementById('save-config-btn');
    const resetBtn = document.getElementById('reset-config-btn');
    const exportBtn = document.getElementById('export-config-btn');
    const importBtn = document.getElementById('import-config-btn');
    const importInput = document.getElementById('import-config-input');

    saveBtn.addEventListener('click', saveConfiguration);
    resetBtn.addEventListener('click', resetConfiguration);
    exportBtn.addEventListener('click', exportConfiguration);
    importBtn.addEventListener('click', () => importInput.click());
    importInput.addEventListener('change', importConfiguration);
}

function saveConfiguration() {
    // Save credits
    localStorage.setItem('credits', JSON.stringify(credits));

    showNotification(
        currentLang === 'en'
            ? `Configuration saved successfully!`
            : `Konfiguration erfolgreich gespeichert!`
    );
}

function exportConfiguration() {
    const config = {
        version: '1.0.0',
        lastModified: new Date().toISOString(),
        images: JSON.parse(localStorage.getItem('uploadedImages') || '{}'),
        teamImages: JSON.parse(localStorage.getItem('teamImages') || '{}'),
        credits: JSON.parse(localStorage.getItem('credits') || '[]'),
        theme: localStorage.getItem('theme') || 'light',
        language: localStorage.getItem('language') || 'en'
    };

    const dataStr = JSON.stringify(config, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `config-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showNotification(
        currentLang === 'en'
            ? `Configuration exported successfully!`
            : `Konfiguration erfolgreich exportiert!`
    );
}

function importConfiguration(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const config = JSON.parse(e.target.result);

            // Validate config structure
            if (!config.version) {
                throw new Error('Invalid config file: missing version');
            }

            // Import data to localStorage
            if (config.images) {
                localStorage.setItem('uploadedImages', JSON.stringify(config.images));
            }
            if (config.teamImages) {
                localStorage.setItem('teamImages', JSON.stringify(config.teamImages));
            }
            if (config.credits) {
                localStorage.setItem('credits', JSON.stringify(config.credits));
                credits = config.credits;
            }
            if (config.theme) {
                localStorage.setItem('theme', config.theme);
            }
            if (config.language) {
                localStorage.setItem('language', config.language);
            }

            showNotification(
                currentLang === 'en'
                    ? `Configuration imported successfully! Reloading page...`
                    : `Konfiguration erfolgreich importiert! Seite wird neu geladen...`
            );

            // Reload page to apply changes
            setTimeout(() => {
                location.reload();
            }, 1500);

        } catch (error) {
            showNotification(
                currentLang === 'en'
                    ? `Error importing configuration: ${error.message}`
                    : `Fehler beim Importieren der Konfiguration: ${error.message}`,
                true
            );
        }
    };

    reader.readAsText(file);

    // Reset input so same file can be selected again
    event.target.value = '';
}

function resetConfiguration() {
    if (confirm(currentLang === 'en'
        ? 'Are you sure you want to reset all configuration? This cannot be undone.'
        : 'Sind Sie sicher, dass Sie die gesamte Konfiguration zurücksetzen möchten? Dies kann nicht rückgängig gemacht werden.')) {

        // Clear all data
        localStorage.removeItem('uploadedImages');
        localStorage.removeItem('credits');
        localStorage.removeItem('teamImages');

        // Reset state
        uploadedImages = {};
        credits = [];

        showNotification(
            currentLang === 'en'
                ? `Configuration reset successfully! Reloading page...`
                : `Konfiguration erfolgreich zurückgesetzt! Seite wird neu geladen...`
        );

        // Reload page to clear all UI
        setTimeout(() => {
            location.reload();
        }, 1500);
    }
}

// ===== Initialize Setup Page =====
function initSetup() {
    initImageSlots();
    initCreditsManagement();
    initConfigActions();
    initTeamImages();
}

// ===== Team Images Management =====
function initTeamImages() {
    const teamSlots = document.querySelectorAll('.team-image-slot');

    teamSlots.forEach(slot => {
        const slotContent = slot.querySelector('.slot-content');
        const fileInput = slot.querySelector('.team-file-input');
        const slotImage = slot.querySelector('.slot-image');
        const slotPlaceholder = slot.querySelector('.slot-placeholder');
        const slotInfo = slot.querySelector('.slot-info');
        const imageName = slot.querySelector('.image-name');
        const removeBtn = slot.querySelector('.remove-image-btn');
        const memberId = slot.dataset.teamMember;

        // Load saved image if exists
        loadTeamImage(memberId, slotImage, slotPlaceholder, slotInfo, imageName, slotContent);

        // Click to select file
        slotContent.addEventListener('click', () => {
            if (slotContent.classList.contains('empty')) {
                fileInput.click();
            }
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleTeamImageUpload(file, memberId, slotImage, slotPlaceholder, slotInfo, imageName, slotContent);
            }
        });

        // Drag and drop
        slotContent.addEventListener('dragover', (e) => {
            e.preventDefault();
            slotContent.classList.add('drag-over');
        });

        slotContent.addEventListener('dragleave', () => {
            slotContent.classList.remove('drag-over');
        });

        slotContent.addEventListener('drop', (e) => {
            e.preventDefault();
            slotContent.classList.remove('drag-over');

            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                handleTeamImageUpload(file, memberId, slotImage, slotPlaceholder, slotInfo, imageName, slotContent);
            }
        });

        // Remove button
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeTeamImage(memberId, slotImage, slotPlaceholder, slotInfo, slotContent);
        });
    });
}

function handleTeamImageUpload(file, memberId, slotImage, slotPlaceholder, slotInfo, imageName, slotContent) {
    const reader = new FileReader();

    reader.onload = (e) => {
        const imageData = e.target.result;

        // Save to localStorage
        const teamImages = JSON.parse(localStorage.getItem('teamImages') || '{}');
        teamImages[memberId] = {
            data: imageData,
            name: file.name
        };
        localStorage.setItem('teamImages', JSON.stringify(teamImages));

        // Display image
        slotImage.src = imageData;
        slotImage.style.display = 'block';
        slotPlaceholder.style.display = 'none';
        slotInfo.style.display = 'flex';
        imageName.textContent = file.name;
        slotContent.classList.remove('empty');

        showNotification(`Team Member ${memberId} image uploaded successfully`);
    };

    reader.readAsDataURL(file);
}

function loadTeamImage(memberId, slotImage, slotPlaceholder, slotInfo, imageName, slotContent) {
    const teamImages = JSON.parse(localStorage.getItem('teamImages') || '{}');

    if (teamImages[memberId]) {
        slotImage.src = teamImages[memberId].data;
        slotImage.style.display = 'block';
        slotPlaceholder.style.display = 'none';
        slotInfo.style.display = 'flex';
        imageName.textContent = teamImages[memberId].name;
        slotContent.classList.remove('empty');
    }
}

function removeTeamImage(memberId, slotImage, slotPlaceholder, slotInfo, slotContent) {
    const teamImages = JSON.parse(localStorage.getItem('teamImages') || '{}');
    delete teamImages[memberId];
    localStorage.setItem('teamImages', JSON.stringify(teamImages));

    slotImage.src = '';
    slotImage.style.display = 'none';
    slotPlaceholder.style.display = 'flex';
    slotInfo.style.display = 'none';
    slotContent.classList.add('empty');

    showNotification(`Team Member ${memberId} image removed`);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSetup);
} else {
    initSetup();
}
