const img = (name) => `/images/${name}`
const video = (name) => `/videos/${name}`

export const brand = {
  logoDark: img('liftoff-logo-dark.svg'),
  logoLight: img('liftoff-logo-light.svg'),
  footerWordmark: img('liftoff-wordmark.svg'),
}

export const icons = {
  arrow: img('6b1146592e0a3c00fca11158_b15018696b93c1477dbd55f167f206d7_Vector.svg'),
  sparkle: img('6b118a931cd3073ef188c04e_hugeicons_ai-magic.svg'),
  tick: img('6b11a8fc7e37d0022d463276_Vector.svg'),
  priceTick: img('6b12cf83eb1a32aacaa1ec49_Vector.svg'),
  plus: img('6b12e8b701292b272fde8df4_plus-svgrepo-com.svg'),
  graph: img('6b1256ea354b5bcbaa19adc6_Graph.svg'),
  dollar: img('6b12588a2afdede57559f12e_Dollar-Minimalistic.svg'),
  workflow: img('6b12589605e0a3b5fa717357_boxicons_workflow-alt-filled.svg'),
  folder: img('6b12af1f4458fc3d0ff6ba34_Folder-With-Files.svg'),
  bolt: img('6b12af361508d37763e00d04_Bolt.svg'),
  chart: img('6b12af5dc4019ad8d834cdf2_Chart-Square.svg'),
  sliderPrev: img('6b12c16985b58eaf74a130f9_f1e3456cc87d151db41abf03ac636bd4_Menu-Dots-Square.webp'),
  sliderNext: img('6b12c1b3c3e41fde3a445025_Alt-Arrow-Right.webp'),
  letter: img('6b163b8f48b250cec0803c1a_Letter.svg'),
  phone: img('6b163ba4e685b701ad2639d9_Outgoing-Call-Rounded.svg'),
  map: img('6b163bb548b250cec080408c_Map-Point-Wave.svg'),
  info: img('6b16aa7af3059e61de9dad56_Info-Square.svg'),
  check: img('6b16aa8ce3a9152ac9595061_Check-Square.svg'),
  medal: img('6b16af061dbcc21a72243ec2_c089a151f136674bec15b2e369ed546d_Medal-Ribbon.svg'),
  shield: img('6b16af061dbcc21a72243ec3_56f71e4bd8bb1b00436ed6ca416564f8_Frame.svg'),
  heart: img('6b16af061dbcc21a72243ec4_4b2e2ec8ef8d7797a9479a41f026fb3d_Heart.svg'),
  users: img('6b16af061dbcc21a72243ec5_9aaa1286624837b72da1df86865f6a6e_Users-Group-Rounded.svg'),
  lock: img('utility-lock.ae54711958.svg'),
}

export const hero = {
  dashboard: img('6b1189fab9ebbfa9f9fc211b_4e5c9cd19ebf625b0911f6fc0c8b0795_Group-1171276390.webp'),
  bg: img('6b118fb74bf4fc529eb5b177_Rectangle-6881-3-.webp'),
  bgLines: img('6b118ec5d7d0c5d8945b310e_Group-1171276388.webp'),
}

export const logos = [
  img('6b1191cfdd68fe526b8456d9_Logo-46-.svg'),
  img('6b1191d7893e1f0df230d8d9_Logo-47-.svg'),
  img('6b1191df41faf5b31132e911_Logo-48-.svg'),
  img('6b1191e84401372bac16a544_Logo-49-.svg'),
  img('6b1191fd825569d5424f0e09_Logo-50-.svg'),
]

export const featureCardBg = img('6b11952522e504b0e52c3e95_Rectangle-6881-5-.webp')

const motion = (id, name) => ({
  webm: video(`${id}_${name}_webm.webm`),
  mp4: video(`${id}_${name}_mp4.mp4`),
})

export const videos = {
  motion1: motion('6b1399ed101b10ee7de31469', 'motion1'),
  motion2: motion('6b139efc3ddc593f4a9ffb7a', 'motion2'),
  motion3: motion('6b139ed93738cb2f0e321efb', 'motion3'),
  motion4: motion('6b139ea3804c54ca799e57cc', 'motion4'),
  motion5: motion('6b139a222e690bfdf6ba15d7', 'motion5'),
  integration: motion('6b182ad8e99712db5910e9b4', 'Motion'),
  cta: motion('6b1391ac1883077cc8d35a16', 'CTA-Background-Motion-v2'),
}

export const product = {
  main: img('6b1254c7a42a8969bf27cf8b_Frame-2147239875.webp'),
  revenue: img('6b1258e4db445b14001c6586_Frame-2147239971-1-.webp'),
  overview: img('6b1258f03dd736cd13bfacd7_Frame-2147239952.webp'),
  workflow: img('6b125901978f4f65ef10c738_Frame-2147239984.webp'),
}

export const people = {
  daniel: img('6b12ba694256a02137d0565e_Frame-2147239893.webp'),
  olivia: img('6b12beedaa010c7f3745f46c_nbkj.webp'),
  ethan: img('6b12c0c7013dde02942d3e88_cjkvbnifg.webp'),
}

export const about = {
  left: img('6b163f6af162e0151980c451_Frame-2147240040.webp'),
  middle: img('6b163f803f93eed9cfc0d11d_Frame-2147240042.webp'),
  right: img('6b163f97b1ceff0d07d2ff43_Frame-2147240041.webp'),
}

export const blogImages = {
  workflows: img('6b1e98fbe580b3218163dc59_Frame-2147240876.jpg'),
  planning: img('6b1e98b2a002f1637c38c475_Frame-2147240875.jpg'),
  future: img('6b1e98794343d59386ded765_Frame-2147240874.jpg'),
  tools: img('6b1e9831aa6a9c2725b29648_Frame-2147240873.jpg'),
  data: img('6b1e97f7678784e28aee866b_Frame-2147240872.jpg'),
  automate: img('6b1e97200605e5fc5dc9be41_Frame-2147240122-1-.jpg'),
}

export const notFoundImage = img('6b118015c31570628f44bc45_Group-1171276413.webp')
