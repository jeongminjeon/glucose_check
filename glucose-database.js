// Glucose Database Manager
class GlucoseDatabase {
    constructor() {
        this.foods = [];
        this.loaded = false;
    }

    async loadDatabase() {
        if (this.loaded) {
            return;
        }

        try {
            const response = await fetch('glucose_data.json');
            if (!response.ok) {
                throw new Error('Failed to load glucose database');
            }
            const data = await response.json();
            this.foods = data.foods || [];
            this.loaded = true;
        } catch (error) {
            console.error('Error loading glucose database:', error);
            this.foods = [];
            this.loaded = true; // Mark as loaded even if failed to prevent retry loops
        }
    }

    // Normalize food name for matching
    normalizeName(name) {
        return name.toLowerCase()
            .trim()
            .replace(/[^\w\s]/g, '') // Remove special characters
            .replace(/\s+/g, ' '); // Normalize whitespace
    }

    // Find glucose info by food name (fuzzy matching)
    getGlucoseInfo(foodName) {
        if (!this.loaded || !foodName) {
            return null;
        }

        const normalizedSearch = this.normalizeName(foodName);
        
        // Try exact match first
        let match = this.foods.find(food => 
            this.normalizeName(food.name) === normalizedSearch
        );

        if (match) {
            return { ...match };
        }

        // Try partial match (contains)
        match = this.foods.find(food => 
            this.normalizeName(food.name).includes(normalizedSearch) ||
            normalizedSearch.includes(this.normalizeName(food.name))
        );

        if (match) {
            return { ...match };
        }

        // Try word-by-word matching
        const searchWords = normalizedSearch.split(' ');
        match = this.foods.find(food => {
            const foodWords = this.normalizeName(food.name).split(' ');
            return searchWords.some(word => 
                foodWords.some(foodWord => 
                    foodWord.includes(word) || word.includes(foodWord)
                )
            );
        });

        if (match) {
            return { ...match };
        }

        return null;
    }

    // Get all foods (for debugging)
    getAllFoods() {
        return [...this.foods];
    }
}

// Create global instance
const glucoseDB = new GlucoseDatabase();


