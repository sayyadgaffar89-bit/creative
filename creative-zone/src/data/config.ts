/** Owner-editable details. Leave optional URLs blank until verified. */
export const business = {
 name: 'Creative Zone Hair & Beauty Salon', shortName: 'Creative Zone', phone: '+91 75003 58178', phoneHref: 'tel:+917500358178', whatsapp: '917500358178',
 address: 'Neknumpur Road, Alkapoor Township, opposite Shiva Super Market, Chintachettu Circle, Hyderabad, Telangana 500089, India',
 location: 'Alkapoor Township, Hyderabad', closing: '10:30 PM', rating: '4.9', reviews: '728',
 // Coordinates are from a matching third-party directory, not independently verified. Owner must confirm.
 coordinates: '17.3935343,78.3770135',
 googleReviewsUrl: '', instagramUrl: '', productionUrl: '',
};
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.coordinates)}`;
export const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(business.coordinates)}&z=17&output=embed`;
export const wa = (message: string) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
export const generalMessage = 'Hello Creative Zone Hair & Beauty Salon!\n\nI would like to enquire about booking an appointment.\n\nName: \nService: \nPreferred Date: \nPreferred Time: \n\nPlease let me know the available appointment slots.\n\nThank you!';
export const serviceMessage = (service: string) => `Hello Creative Zone Hair & Beauty Salon!\n\nI would like to enquire about ${service}. Please let me know if it is available and share the pricing.\n\nThank you!`;
