describe('Ukrainian translations', () => {
    ['uk_UA', 'ua_UA'].forEach((locale) => {
        it(`loads the ${locale} locale`, () => {
            cy.visit('/tests/index.html');
            cy.window().then((win) => win.$.getScript(`/dist/js/i18n/defaults-${locale}.js`));
            cy.selectpicker({ attrs: { multiple: true }, options: { actionsBox: true } });
            cy.get('.filter-option-inner-inner').should('have.text', 'Нічого не вибрано');
            cy.get('.bs-select-all').should('have.text', 'Вибрати все');
        });
    });
});
