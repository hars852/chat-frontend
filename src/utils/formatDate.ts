export const formatDate = (value: string) => new Intl.DateTimeFormat().format(new Date(value))
