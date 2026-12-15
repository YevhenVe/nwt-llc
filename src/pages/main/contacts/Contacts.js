import React from 'react';
import { useTranslation } from 'react-i18next';
import { ReactComponent as FacebookIcon } from 'assets/icons/Facebook.svg';
import { ReactComponent as InstagramIcon } from 'assets/icons/Instagram.svg';
import { ReactComponent as YoutubeIcon } from 'assets/icons/Youtube.svg';
import { ReactComponent as LinkedinIcon } from 'assets/icons/Linkedin.svg';
import OfficeImage from 'assets/images/office.jpg';
import ContactForm from 'components/contactForm/contactForm';
import './Contacts.scss';
import ContactDetails from './ContactDetails';

const Contacts = () => {
  const { t } = useTranslation();
  return (
    <div className="contacts-wrapper" name="contacts">
      <div className="contacts-box">
        <div className="side-left">
          <div className="contacts-label">
            <div className="pre-label">{t('contact')}</div>
            <div className="after-label">{t('us')}</div>
          </div>
          <ContactDetails t={t} />
          <div className="contacts-label follow-us">
            <div className="pre-label">{t('follow')}</div>
            <div className="after-label">{t('us')}</div>
          </div>
          <div className="social-icons">
            <a href="https://www.facebook.com/llc.nwt" target="_blank" rel="noopener noreferrer" title="Facebook">
              <FacebookIcon />
            </a>
            <a href="https://www.instagram.com/nwt_llc" target="_blank" rel="noopener noreferrer" title="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://www.youtube.com/@officenwt" target="_blank" rel="noopener noreferrer" title="Youtube">
              <YoutubeIcon />
            </a>
            <a
              href="https://www.linkedin.com/company/nwt-llc/"
              target="_blank"
              rel="noopener noreferrer"
              title="Youtube"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
        <div className="side-right">
          <ContactForm className="text-aria-contacts" />
        </div>
      </div>
      <iframe
        className="map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d202.58918035197308!2d-84.3238769!3d34.0517843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f5959a5794f9df%3A0x75a68ad86afb1573!2sNew%20World%20Telecom%20LLC%2C%205055%20Old%20Ellis%20Point%20Unit%20D2%2C%20Roswell%2C%20GA%2030076!5e1!3m2!1sen!2sus!4v1764967260745!5m2!1sen!2sus"
        width="100%"
        height="600"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="5055 Old Ellis Point, Unit D2, Roswell, GA 30076"
      ></iframe>
      <div className="office-image">
        <img src={OfficeImage} alt="front door of the office" />
      </div>
    </div>
  );
};

export default Contacts;
