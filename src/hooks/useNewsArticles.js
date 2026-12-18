import { useTranslation } from "react-i18next";

export const ARTICLE_COUNT = 9;

// Builds the article list from the translation files, so it follows the active language.
export default function useNewsArticles() {
    const { t } = useTranslation();

    return Array.from({ length: ARTICLE_COUNT }, (_, i) => {
        const id = i + 1;
        const cardNum = `card${id}`;
        const tags = t(`newsCard.cards.${cardNum}.tags`, { returnObjects: true });
        return {
            id,
            cardNum,
            title: t(`newsCard.cards.${cardNum}.title`),
            description: t(`newsCard.cards.${cardNum}.description`),
            date: t(`newsCard.cards.${cardNum}.date`),
            author: t(`newsCard.cards.${cardNum}.author`),
            tags: Array.isArray(tags) ? tags : [],
        };
    });
}

export function filterArticles(articles, query, tag) {
    const q = query.trim().toLocaleLowerCase();
    return articles.filter((a) => {
        if (tag && !a.tags.includes(tag)) return false;
        if (!q) return true;
        return [a.title, a.description, a.author, ...a.tags]
            .some((field) => field.toLocaleLowerCase().includes(q));
    });
}
