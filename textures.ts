import { NearestFilter, TextureLoader, RepeatWrapping } from 'three';
import { images } from './images';

const dirtTexture = new TextureLoader().load(images.dirt);
const logTexture = new TextureLoader().load(images.log);
const grassTexture = new TextureLoader().load(images.grass);
const glassTexture = new TextureLoader().load(images.glass);
const woodTexture = new TextureLoader().load(images.wood);
const groundTexture = new TextureLoader().load(images.grass);

dirtTexture.magFilter = NearestFilter;
logTexture.magFilter = NearestFilter;
grassTexture.magFilter = NearestFilter;
glassTexture.magFilter = NearestFilter;
woodTexture.magFilter = NearestFilter;
groundTexture.magFilter = NearestFilter;
groundTexture.wrapS = RepeatWrapping;
groundTexture.wrapT = RepeatWrapping;

export {
  dirtTexture,
  logTexture,
  grassTexture,
  glassTexture,
  woodTexture,
  groundTexture,
};
