import { createContext, useContext, useReducer, useCallback } from 'react';
import { menuItems } from '../data/menuData';

const KioskContext = createContext();

const initialState = {
    mode: null, // null = detection screen
    phase: 'detection', // detection | ordering | payment | complete
    cart: [],
    analytics: {
        blind: 0,
        deaf: 0,
        cognitive: 0,
        normal: 0,
        totalOrders: 0,
    },
    showAnalytics: false,
    emergencyActive: false,
};

function kioskReducer(state, action) {
    switch (action.type) {
        case 'SET_MODE':
            return {
                ...state,
                mode: action.payload,
                phase: 'ordering',
                analytics: {
                    ...state.analytics,
                    [action.payload]: state.analytics[action.payload] + 1,
                },
            };

        case 'ADD_TO_CART': {
            const existing = state.cart.find((item) => item.id === action.payload.id);
            if (existing) {
                return {
                    ...state,
                    cart: state.cart.map((item) =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }
            return {
                ...state,
                cart: [...state.cart, { ...action.payload, quantity: 1 }],
            };
        }

        case 'REMOVE_FROM_CART':
            return {
                ...state,
                cart: state.cart.filter((item) => item.id !== action.payload),
            };

        case 'UPDATE_QUANTITY': {
            if (action.payload.quantity <= 0) {
                return {
                    ...state,
                    cart: state.cart.filter((item) => item.id !== action.payload.id),
                };
            }
            return {
                ...state,
                cart: state.cart.map((item) =>
                    item.id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                ),
            };
        }

        case 'GO_TO_PAYMENT':
            return { ...state, phase: 'payment' };

        case 'COMPLETE_ORDER':
            return {
                ...state,
                phase: 'complete',
                analytics: {
                    ...state.analytics,
                    totalOrders: state.analytics.totalOrders + 1,
                },
            };

        case 'RESET':
            return { ...initialState, analytics: state.analytics };

        case 'TOGGLE_ANALYTICS':
            return { ...state, showAnalytics: !state.showAnalytics };

        case 'SET_EMERGENCY':
            return { ...state, emergencyActive: action.payload };

        default:
            return state;
    }
}

export function KioskProvider({ children }) {
    const [state, dispatch] = useReducer(kioskReducer, initialState);

    const setMode = useCallback(
        (mode) => dispatch({ type: 'SET_MODE', payload: mode }),
        []
    );

    const addToCart = useCallback(
        async (item) => {
            dispatch({ type: 'ADD_TO_CART', payload: item });
            try {
                await fetch('http://localhost:5000/api/cart', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: item.id, name: item.name, price: item.price, quantity: 1 })
                });
            } catch (e) {
                console.error("API Error: cart sync failed", e);
            }
        },
        []
    );

    const removeFromCart = useCallback(
        (id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id }),
        []
    );

    const updateQuantity = useCallback(
        (id, quantity) =>
            dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } }),
        []
    );

    const goToPayment = useCallback(
        () => dispatch({ type: 'GO_TO_PAYMENT' }),
        []
    );

    const completeOrder = useCallback(
        () => dispatch({ type: 'COMPLETE_ORDER' }),
        []
    );

    const resetKiosk = useCallback(() => dispatch({ type: 'RESET' }), []);

    const toggleAnalytics = useCallback(
        () => dispatch({ type: 'TOGGLE_ANALYTICS' }),
        []
    );

    const setEmergency = useCallback(
        (val) => dispatch({ type: 'SET_EMERGENCY', payload: val }),
        []
    );

    const cartTotal = state.cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const cartCount = state.cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    return (
        <KioskContext.Provider
            value={{
                ...state,
                menuItems,
                cartTotal,
                cartCount,
                setMode,
                addToCart,
                removeFromCart,
                updateQuantity,
                goToPayment,
                completeOrder,
                resetKiosk,
                toggleAnalytics,
                setEmergency,
            }}
        >
            {children}
        </KioskContext.Provider>
    );
}

export function useKiosk() {
    const context = useContext(KioskContext);
    if (!context) throw new Error('useKiosk must be used within KioskProvider');
    return context;
}
