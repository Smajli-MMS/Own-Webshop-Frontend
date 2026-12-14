import smartphone from '../images/iphone.jpg';
import audio from '../images/sony.jpg';
import computer from '../images/dell.jpg';
import gaming from '../images/xbox.jpg';
import appliances from '../images/bosch.jpg';

export const categories = [
    { slug: 'smartphones', name: 'Smartphones', image: smartphone, match: /iphone|galaxy|nokia|xiaomi|oneplus|smartphone/i, group: 1 },
    { slug: 'audio', name: 'Audio & Hi-Fi', image: audio, match: /WH-?1000|kopfhörer|headphones|lautsprecher|soundbar/i },
    { slug: 'computer', name: 'Computer', image: computer, match: /macbook|dell|pavilion|elitebook|laptop|desktop/i, group: 3 },
    { slug: 'gaming', name: 'Gaming', image: gaming, match: /xbox|nintendo|playstation|gaming/i, group: 2 },
    { slug: 'haushalt', name: 'Haushalt', image: appliances, match: /waschmaschine|washing machine|washer|front load/i, group: 4 }
];

export function categoryOf(product) {
    // Older API responses use enum ordinals and can give unrelated products the same group.
    const namedCategory = categories.find(category => category.match.test(product.name));
    return namedCategory?.slug ?? categories.find(category => category.group != null && category.group === product.productGroupId)?.slug;
}

export const price = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
export const categoryPath = slug => '/produkte?kategorie=' + encodeURIComponent(slug);
