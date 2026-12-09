const DAYS_MAP = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

export function isOpticsOpen(schedules) {
    if (!schedules || typeof schedules !== 'object') return null;

    const now = new Date();
    const dayKey = DAYS_MAP[now.getDay()];
    const todaySchedule = schedules[dayKey];

    if (!todaySchedule || todaySchedule.closed || !todaySchedule.open || !todaySchedule.close) {
        return false;
    }

    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const [openH, openM] = todaySchedule.open.split(':').map(Number);
    const [closeH, closeM] = todaySchedule.close.split(':').map(Number);

    const openMinutes = openH * 60 + openM;
    const closeMinutes = closeH * 60 + closeM;

    return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
}

export function buildWhatsAppLink(phoneNumber, message) {
    if (!phoneNumber) return '#';
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    const encodedText = encodeURIComponent(message);
    return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}