export type Service = { id:string; title:string; category:string; description:string; image:string; alt:string; number:string };
// Candidate enquiries only: owner should confirm and edit this list before launch.
export const services: Service[] = [
 {id:'haircuts',title:'Haircuts',category:'Hair',description:'A considered cut, tailored to your personal style. Ask us about options for your next look.',image:'/photos/cut-fade.webp',alt:'Side profile of a client with a textured high fade',number:'01'},
 {id:'hairstyling',title:'Hair Styling',category:'Hair',description:'From a fresh finish to a new direction, start a conversation about the style you have in mind.',image:'/photos/cut-beard-fade.webp',alt:'Side profile showing a styled textured top, fade and groomed beard',number:'02'},
 {id:'hair-care',title:'Hair Care',category:'Hair',description:'Enquire about care and treatments suited to your hair and your routine.',image:'/photos/greenery.webp',alt:'Inside Creative Zone with a hair colour swatch display beneath hanging greenery',number:'03'},
 {id:'beard-styling',title:'Beard Styling',category:'Beard & Grooming',description:'Thoughtful grooming and clean finishing. Ask about beard styling and combinations.',image:'/photos/cut-beard.webp',alt:'Side profile of a client with a full shaped beard and tapered haircut',number:'04'},
 {id:'facial',title:'Facial Services',category:'Skin & Beauty',description:'Take a moment for yourself. Contact the salon to discuss available facial services.',image:'/photos/interior-green.webp',alt:'Creative Zone salon interior with green styling chairs',number:'05'},
 {id:'pedicure',title:'Pedicure',category:'Skin & Beauty',description:'A little time dedicated to care. Ask the salon about current availability.',image:'/photos/care-corner.webp',alt:'Lounge sofa and wash and foot-care corner inside Creative Zone',number:'06'},
 {id:'head-massage',title:'Head Massage',category:'Relaxation & Care',description:'Make space to unwind. Enquire about adding a head massage to your visit.',image:'/photos/care-corner.webp',alt:'Lounge sofa and wash corner inside Creative Zone',number:'07'},
];
export const nav = [{to:'/',label:'Home'},{to:'/services',label:'Services'},{to:'/gallery',label:'Gallery'},{to:'/about',label:'About'},{to:'/reviews',label:'Reviews'},{to:'/contact',label:'Contact'}];
export const galleryCategories = ['Haircuts','Beard Styling','Salon Interior','Celebrations'];
// Owner-supplied photos. Screenshot overlays were cropped; nothing was retouched by AI.
export const gallery = [
 {id:1, category:'Haircuts', title:'Textured fade', src:'/photos/cut-beard-fade.webp', alt:'Side profile showing a styled textured top, fade and groomed beard', credit:''},
 {id:2, category:'Beard Styling', title:'Shape & taper', src:'/photos/cut-beard.webp', alt:'Side profile of a client with a full shaped beard and tapered haircut', credit:''},
 {id:3, category:'Haircuts', title:'High volume fade', src:'/photos/cut-fade.webp', alt:'Side profile of a client with a textured high fade', credit:''},
 {id:4, category:'Salon Interior', title:'The styling floor', src:'/photos/interior-stations.webp', alt:'Striped ceiling, black styling chairs, blue sofa and wash corner at Creative Zone', credit:'Photo via Google Maps'},
 {id:5, category:'Salon Interior', title:'Under the greenery', src:'/photos/greenery.webp', alt:'Inside Creative Zone with a hair colour swatch display beneath hanging greenery', credit:''},
 {id:6, category:'Salon Interior', title:'The green chairs', src:'/photos/interior-green.webp', alt:'Long view of Creative Zone with a row of green styling chairs', credit:'Photo via Google Maps'},
 {id:7, category:'Celebrations', title:'Dressed for the day', src:'/photos/celebration-day.webp', alt:'Creative Zone decorated with black and white balloons', credit:'Photo via Google Maps'},
 {id:8, category:'Celebrations', title:'After-hours glow', src:'/photos/celebration-night.webp', alt:'Balloon decorations lit in blue, purple and amber at Creative Zone', credit:'Photo via Google Maps'},
];
export type GalleryItem = typeof gallery[number];
