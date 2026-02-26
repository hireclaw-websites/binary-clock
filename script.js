class BinaryClock {
    constructor() {
        this.is24Hour = true;
        this.learnMode = false;
        this.themes = ['', 'theme-amber', 'theme-red', 'theme-blue', 'theme-white'];
        this.currentTheme = 0;
        
        this.init();
    }
    
    init() {
        this.bindElements();
        this.bindEvents();
        this.startClock();
    }
    
    bindElements() {
        this.regularTimeEl = document.getElementById('regular-time');
        this.toggleFormatBtn = document.getElementById('toggle-format');
        this.toggleThemeBtn = document.getElementById('toggle-theme');
        this.toggleLearnBtn = document.getElementById('toggle-learn');
        this.body = document.body;
        
        // Get all bit elements organized by section
        this.sections = {
            hours: document.querySelector('[data-section="hours"]'),
            minutes: document.querySelector('[data-section="minutes"]'),
            seconds: document.querySelector('[data-section="seconds"]')
        };
    }
    
    bindEvents() {
        this.toggleFormatBtn.addEventListener('click', () => this.toggleFormat());
        this.toggleThemeBtn.addEventListener('click', () => this.toggleTheme());
        this.toggleLearnBtn.addEventListener('click', () => this.toggleLearnMode());
    }
    
    toggleFormat() {
        this.is24Hour = !this.is24Hour;
        this.updateClock();
    }
    
    toggleTheme() {
        // Remove current theme
        this.body.classList.remove(this.themes[this.currentTheme]);
        
        // Move to next theme
        this.currentTheme = (this.currentTheme + 1) % this.themes.length;
        
        // Apply new theme
        if (this.themes[this.currentTheme]) {
            this.body.classList.add(this.themes[this.currentTheme]);
        }
    }
    
    toggleLearnMode() {
        this.learnMode = !this.learnMode;
        this.body.classList.toggle('learn-mode', this.learnMode);
        this.toggleLearnBtn.classList.toggle('active', this.learnMode);
    }
    
    startClock() {
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);
    }
    
    updateClock() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        
        // Update regular time display
        let displayHours = hours;
        let ampm = '';
        
        if (!this.is24Hour) {
            ampm = hours >= 12 ? ' PM' : ' AM';
            displayHours = hours % 12;
            displayHours = displayHours ? displayHours : 12;
        }
        
        const timeString = 
            String(displayHours).padStart(2, '0') + ':' +
            String(minutes).padStart(2, '0') + ':' +
            String(seconds).padStart(2, '0') +
            ampm;
        
        this.regularTimeEl.textContent = timeString;
        
        // Update binary display
        this.updateSection('hours', hours);
        this.updateSection('minutes', minutes);
        this.updateSection('seconds', seconds);
    }
    
    updateSection(sectionName, value) {
        const section = this.sections[sectionName];
        const columns = section.querySelectorAll('.binary-column');
        
        columns.forEach(column => {
            const bitValue = parseInt(column.dataset.value);
            const bit = column.querySelector('.bit');
            
            if (value & bitValue) {
                bit.classList.add('active');
            } else {
                bit.classList.remove('active');
            }
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new BinaryClock();
});
