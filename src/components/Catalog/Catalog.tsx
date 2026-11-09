import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import './styles.scss';

type PropsType = {};

export const Catalogg: FC<PropsType> = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="catalog">
      <div className="catalog__header" onClick={() => navigate('/catalog')}>
        {t('catalog')}
      </div>
      <div className="catalog__content">
        <div
          className="catalog-img catalog__content-serving"
          onClick={() => navigate('/catalog')}
        >
          {t('serving')}
        </div>
        <div
          className="catalog-img catalog__content-curtains"
          onClick={() => navigate('/projects')}
        >
          {t('curtains')}
        </div>
        <div
          className="catalog-img catalog__content-furniture"
          onClick={() => navigate('/catalog')}
        >
          {t('furniture')}
        </div>
        <div
          className="catalog-img catalog__content-accessories"
          onClick={() => navigate('/catalog')}
        >
          {t('accessories')}
        </div>
      </div>
    </div>
  );
};
