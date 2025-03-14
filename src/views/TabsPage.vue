<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet />

      <ion-tab-bar :slot="isPlatform('desktop') ? 'top' : 'bottom'" color="primary">
        <ion-tab-button tab="tabMap" href="/map">
          <ion-icon :src="mapOutlineIcon" />
          <ion-label>{{ 'Map' }}</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="tabList" href="/list">
          <ion-icon :src="listDetailsOutlineIcon" />
          <ion-label>{{ 'List' }}</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="tabAddLocation" href="/new">
          <ion-icon :src="plusOutlineIcon" />
          <ion-label>{{ 'New' }}</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="tabGame" href="/game">
          <ion-icon :src="arcadeOutlineIcon" />
          <ion-label>{{ 'Games' }}</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="tabEvent" href="/profile">
          <ion-icon :src="userOutlineIcon" />
          <ion-label>{{ 'Profile' }}</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { IonIcon, IonLabel, IonPage, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, isPlatform } from '@ionic/vue';
import arcadeOutlineIcon from '@tabler/icons/outline/brand-apple-arcade.svg';
import listDetailsOutlineIcon from '@tabler/icons/outline/list-details.svg';
import mapOutlineIcon from '@tabler/icons/outline/map.svg';
import plusOutlineIcon from '@tabler/icons/outline/plus.svg';
import userOutlineIcon from '@tabler/icons/outline/user.svg';
</script>
