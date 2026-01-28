import img1 from "../assets/2b1.jpg"
import img2 from "../assets/2b6.jpg"
import img3 from "../assets/2b7.jpg"
import img4 from "../assets/2b8.jpg"
import img5 from "../assets/2b9.jpg"
import walkthroughvideo from "../assets/Frame_2147227443.svg"
import floorplan from "../assets/Floor Plan 1.svg"



export type HeroSlide = {
  title: string
  image: string
}

export const heroSlides: HeroSlide[] = [
  {
    title: '',
    image: img1,
  },
  {
    title: '',
    image: img2,
  },
  {
    title: '',
    image: img3
  },
]

/**
 * Property listing item type and data
 */
export type PropertyItem = {
  id: number
  title: string
  price: string
  image: string
  images?: string[]
  description?: string
  beds?: number
  floorLabel?: string
  walkthroughVideoUrl?: string,
  floorPlanImageUrl?: string,
}

export const propertyItems: PropertyItem[] = [
  {
    id: 1,
    title: 'L04-03 (Ocean View)',
    price: '$688,414',
    image: img3,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 2,
    // unit: 'L04-03',
    floorLabel: '4th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 2,
    title: 'L04-03 (Ocean View)',
    price: '$688,414',
    image: img2,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    // unit: 'L04-03',
    floorLabel: '4th Floor',
     walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 3,
    title: 'L04-03 (Ocean View)',
    price: '$688,414',
    image: img5,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 4,
    // unit: 'L04-03',
    floorLabel: '4th Floor',
     walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 4,
    title: 'L04-03 (Ocean View)',
    price: '$688,414',
    image:
      img4,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    // unit: 'L04-03',
    floorLabel: '4th Floor',
     walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 5,
    title: 'L04-03 (Ocean View)',
    price: '$688,414',
    image:
      img2,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 4,
    // unit: 'L04-03',
    floorLabel: '4th Floor',
     walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 6,
    title: 'L04-03 (Ocean View)',
    price: '$688,414',
    image:
      img1,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 5,
    // unit: 'L04-03',
    floorLabel: '4th Floor',
     walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 7,
    title: 'L05-01 (Ocean View)',
    price: '$688,414',
    image: img3,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 2,
    floorLabel: '5th Floor',
     walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 8,
    title: 'L05-02 (Ocean View)',
    price: '$688,414',
    image: img4,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 2,
    floorLabel: '5th Floor',
     walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 9,
    title: 'L06-01 (Ocean View)',
    price: '$688,414',
    image: img2,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 2,
    floorLabel: '6th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 10,
    title: 'L06-02 (Ocean View)',
    price: '$688,414',
    image: img5,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 2,
    floorLabel: '6th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 11,
    title: 'L07-01 (Ocean View)',
    price: '$688,414',
    image: img1,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 2,
    floorLabel: '7th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 12,
    title: 'L07-02 (Ocean View)',
    price: '$688,414',
    image: img3,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 2,
    floorLabel: '7th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 13,
    title: 'L08-01 (Ocean View)',
    price: '$688,414',
    image: img4,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 2,
    floorLabel: '8th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 14,
    title: 'L08-02 (Ocean View)',
    price: '$688,414',
    image: img2,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 2,
    floorLabel: '8th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 15,
    title: 'L05-03 (Ocean View)',
    price: '$688,414',
    image: img5,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    floorLabel: '5th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 16,
    title: 'L05-04 (Ocean View)',
    price: '$688,414',
    image: img1,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    floorLabel: '5th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 17,
    title: 'L06-03 (Ocean View)',
    price: '$688,414',
    image: img3,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    floorLabel: '6th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 18,
    title: 'L06-04 (Ocean View)',
    price: '$688,414',
    image: img4,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    floorLabel: '6th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 19,
    title: 'L07-03 (Ocean View)',
    price: '$688,414',
    image: img2,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    floorLabel: '7th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 20,
    title: 'L07-04 (Ocean View)',
    price: '$688,414',
    image: img5,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    floorLabel: '7th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 21,
    title: 'L08-03 (Ocean View)',
    price: '$688,414',
    image: img1,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    floorLabel: '8th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
  {
    id: 22,
    title: 'L08-04 (Ocean View)',
    price: '$688,414',
    image: img3,
    description: 'Spacious ocean-facing unit with modern finishes.',
    beds: 3,
    floorLabel: '8th Floor',
    walkthroughVideoUrl: walkthroughvideo,
    floorPlanImageUrl: floorplan,
  },
]
