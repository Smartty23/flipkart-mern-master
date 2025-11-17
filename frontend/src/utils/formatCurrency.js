// Format currency to Nigerian Naira
export const formatCurrency = (amount) => {
    return `₦${amount.toLocaleString()}`;
};

// Currency symbol
export const CURRENCY_SYMBOL = '₦';
