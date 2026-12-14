import Image from 'next/image';

const scenes = {
  room: {
    src: '/studio/reformers.jpg',
    alt: 'Movelle-branded Reformer with cream frame and taupe upholstery',
    position: '50% 50%',
  },
  reception: {
    src: '/studio/inside-studio.jpg',
    alt: 'Reformers arranged beside the sunlit windows inside Movelle Studio',
    position: '50% 50%',
  },
  details: {
    src: '/studio/equipment-detail.jpg',
    alt: 'Pilates springs and straps beside shelves of rings, balls and mats at Movelle Studio',
    position: '50% 50%',
  },
  contact: {
    src: '/studio/exterior.jpg',
    alt: 'Movelle Studio signage on the building exterior in Poblacion, Makati',
    position: '35% 20%',
  },
  about: {
    src: '/studio/equipment-detail.jpg',
    alt: 'Pilates apparatus and neatly arranged equipment inside Movelle Studio',
    position: '50% 45%',
  },
};

export default function StudioScene({ kind }: { kind: keyof typeof scenes }) {
  const scene = scenes[kind];
  return (
    <div className={'studio-scene scene-' + kind}>
      <Image
        src={scene.src}
        alt={scene.alt}
        fill
        sizes="(max-width: 760px) 100vw, 60vw"
        style={{ objectPosition: scene.position }}
      />
    </div>
  );
}
