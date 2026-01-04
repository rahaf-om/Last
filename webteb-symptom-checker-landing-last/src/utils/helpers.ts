export const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ar-EG').format(date);
};
