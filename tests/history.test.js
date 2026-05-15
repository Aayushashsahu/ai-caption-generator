class MockLocalStorage {
    constructor() {
        this.store = {};
    }
    clear() {
        this.store = {};
    }
    getItem(key) {
        return this.store[key] || null;
    }
    setItem(key, value) {
        this.store[key] = String(value);
    }
    removeItem(key) {
        delete this.store[key];
    }
}

global.localStorage = new MockLocalStorage();
global.document = {
    addEventListener: () => {},
    createElement: () => ({
        set textContent(val) {},
        get innerHTML() { return ''; }
    })
};

const { CaptionEngine } = require('../app');

describe('CaptionEngine History Management', () => {
    let engine;

    beforeEach(() => {
        // Clear localStorage and reset engine before each test
        localStorage.clear();
        engine = new CaptionEngine();
    });

    test('saveToHistory should add an entry to history', () => {
        const entry = { topic: 'Test Topic', captions: [] };
        engine.saveToHistory(entry);
        expect(engine.history.length).toBe(1);
        expect(engine.history[0]).toEqual(entry);
    });

    test('saveToHistory should limit history to 50 items', () => {
        // Add 60 items to history
        for (let i = 1; i <= 60; i++) {
            engine.saveToHistory({ id: i, topic: `Topic ${i}` });
        }

        // Verify length is 50
        expect(engine.history.length).toBe(50);

        // Verify it keeps the most recent items
        expect(engine.history[0].id).toBe(60);
        expect(engine.history[49].id).toBe(11);
    });

    test('saveToHistory should persist to localStorage', () => {
        const entry = { topic: 'Persist Test', captions: [] };
        engine.saveToHistory(entry);

        const savedHistory = JSON.parse(localStorage.getItem('reelcraft_history'));
        expect(savedHistory.length).toBe(1);
        expect(savedHistory[0].topic).toBe('Persist Test');
    });

    test('loadHistory should load from localStorage', () => {
        const initialHistory = [{ topic: 'Old Topic' }];
        localStorage.setItem('reelcraft_history', JSON.stringify(initialHistory));

        const newEngine = new CaptionEngine();
        expect(newEngine.history.length).toBe(1);
        expect(newEngine.history[0].topic).toBe('Old Topic');
    });

    test('clearHistory should empty history and remove from localStorage', () => {
        engine.saveToHistory({ topic: 'To Be Cleared' });
        expect(engine.history.length).toBe(1);

        engine.clearHistory();
        expect(engine.history.length).toBe(0);
        expect(localStorage.getItem('reelcraft_history')).toBeNull();
    });
});
