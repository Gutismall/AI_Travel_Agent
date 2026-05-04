export const initialState = {
    currentStep: 1,
    isTransitioning: false,
    isLoading: false,
    generatedTrail: null,
    error: null,
    cityValid: false,
    trailData: {
        trailType: 'bike',
        country: '',
        countryCode: '',
        city: '',
        duration: '',
    },
};

export function trailReducer(state, action) {
    switch (action.type) {
        case 'SET_TRANSITIONING':
            return { ...state, isTransitioning: action.payload };
        case 'NEXT_STEP':
            return {
                ...state,
                currentStep: state.currentStep + 1,
                isTransitioning: false,
                error: null,
                generatedTrail: action.payload ?? state.generatedTrail,
            };
        case 'PREV_STEP':
            // Clear error when going back so the user gets a clean slate to retry
            return { ...state, currentStep: state.currentStep - 1, isTransitioning: false, error: null };
        case 'SET_LOADING':
            return { ...state, isLoading: action.payload, error: action.payload ? null : state.error };
        case 'SET_ERROR':
            return { ...state, error: action.payload, isLoading: false };
        case 'SET_CITY_VALID':
            return { ...state, cityValid: action.payload };
        case 'UPDATE_TRAIL_DATA':
            return { ...state, trailData: { ...state.trailData, ...action.payload } };
        default:
            return state;
    }
}
