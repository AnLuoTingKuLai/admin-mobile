import { defineStore } from 'pinia';
import type { MapLocationInfo } from '../types/mapLocationInfo';

const locationStore = defineStore('mapLocationInfo', {
  state: (): MapLocationInfo => ({
    locationInfo: {
      latitude: undefined,
      longitude: undefined
    }

  }),

  getters: {

  },

  actions: {
    setMapLocationInfo (locationInfo: any) {
      this.locationInfo = locationInfo;
    }
  },

  persist: {
    paths: ['locationInfo']
  }
});

export default locationStore;
