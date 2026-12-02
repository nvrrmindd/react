import { imgUrl } from './Capybara'

export const AVATARS = [
  { id: 'person', label: 'Person' },
  { id: 'person2', label: 'Man' },
  { id: 'woman', label: 'Woman' },
]

/** "You" — a 3D figure. Height is set by the parent, width follows the picture. */
export default function Person({ avatar = 'person' }) {
  return <img className="person-img" src={imgUrl(avatar)} alt="" draggable="false" />
}
