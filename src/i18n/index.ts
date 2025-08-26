import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import {FALL_BACK_LANG} from '../constants';
import {resources} from './resources';
import {renderSystemLang} from './utils';
/*
 ** Initalizing react i18n
 */
export const initI18n = async () => {
  i18n.use(initReactI18next);

  await i18n.init({
    resources,
    lng: renderSystemLang(),
    fallbackLng: FALL_BACK_LANG,
    interpolation: {
      escapeValue: false,
    },
  });

  return i18n;
};
// export default i18n;
