/* global google */
import styles from './map-styles';
import { office, bp } from './constants';
import { requestIdleCallback } from './utils';

class GoogleMap {
  constructor() {
    this.mapElement = document.querySelector('.js-google-map');

    if (!this.mapElement) { return; }

    this.scheduleMapLoading();
  }

  initGoogleMap() {
    this.map = new google.maps.Map(this.mapElement, {
      zoom: 15,
      center: office.position,
      scrollwheel: false,
      draggable: window.innerWidth >= bp.large,
      mapTypeControl: false,
      streetViewControl: false,
      styles,
    });

    this.initMarker();
    this.handleMapEvents();
  }

  initMarker() {
    const icon = {
      url: this.mapElement.getAttribute('data-marker'),
      scaledSize: new google.maps.Size(21, 32),
    };

    new google.maps.Marker({
      position: office.position,
      title: office.title,
      map: this.map,
      icon,
    });
  }

  scheduleMapLoading() {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        this.loadMapScript();
      }
    }, { rootMargin: '400px' });
    observer.observe(this.mapElement);
  }

  handleMapEvents() {
    google.maps.event.addDomListener(window, 'resize', () => {
      this.map.setCenter(office.position);
      this.map.setOptions({ draggable: window.innerWidth >= bp.large })
    });

    google.maps.event.addDomListener(window, 'click', () => {
      this.map.setOptions({ draggable: true });
    });
  }

  loadMapScript() {
    window.initMap = this.initGoogleMap.bind(this);
    let script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://maps.googleapis.com/maps/api/js?key=AIzaSyA8mNjxc1yaGiEMBc-yh00fP1-Gchkt2tw&callback=initMap';
    requestIdleCallback(() => document.body.appendChild(script));
  }
}

export default GoogleMap;
