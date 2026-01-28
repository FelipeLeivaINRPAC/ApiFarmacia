export function calculateAge(birthDate: Date | string): number {
    const date = birthDate instanceof Date ? birthDate : new Date(birthDate);

    if (isNaN(date.getTime())) {
        throw new Error("Invalid birth date");
    }

    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();

    const monthDiff = today.getMonth() - date.getMonth();
    const dayDiff = today.getDate() - date.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
    }

    return age;
}

export function calculateRutDV(rut: number | string): string {
    const cleanRut = rut.toString().replace(/\D/g, '');

    let sum = 0;
    let multiplier = 2;

    for (let i = cleanRut.length - 1; i >= 0; i--) {
        sum += Number(cleanRut[i]) * multiplier;
        multiplier = multiplier === 7 ? 2 : multiplier + 1;
    }

    const remainder = 11 - (sum % 11);

    if (remainder === 11) return '0';
    if (remainder === 10) return 'K';

    return remainder.toString();
}

export function formatRut(rut: number | string, dv: string): string {
    const cleanRut = rut.toString().replace(/\D/g, '');

    const reversed = cleanRut.split('').reverse();
    const formatted = [];

    for (let i = 0; i < reversed.length; i++) {
        if (i > 0 && i % 3 === 0) {
        formatted.push('.');
        }
        formatted.push(reversed[i]);
    }

    return `${formatted.reverse().join('')}-${dv.toUpperCase()}`;
}
