import { Container, Link, List, ListItem } from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, Meta } from '../../components/work'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'
import LiveSceneEmbed from '../../components/sc2/live-scene-embed'
import posterEcomdyOffice from '../../public/images/works/ecomdy-office.png'

const Work = () => (
  <Layout
    work={{
      role: 'creator',
      dateCreated: '2026',
      externalUrl: 'https://ecomdy-office.vercel.app/',
      keywords: ['Three.js', 'WebGL', '3D']
    }}
    image={posterEcomdyOffice}
    title="Ecomdy Office 3D"
    description="Ecomdy Office 3D, a personal project: an interactive 3D model of the Ecomdy Media office in Da Nang with floors, rooftop, night mode and event layouts."
  >
    <Container>
      <Title>
        Ecomdy Office 3D <Meta>2026</Meta>
      </Title>
      <P>
        A personal project: an interactive 3D model of the Ecomdy Media office
        at 55 Le Quang Hoa, Hoa Xuan, Da Nang, Vietnam. Orbit, zoom and click
        through each floor, the rooftop, the front yard with its koi pond and
        the event courtyard.
      </P>
      <P>
        It also includes night mode, an event layout, a Mid-Autumn theme and
        layers for staff seating, parking and wiring.
      </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Website</Meta>
          <Link href="https://ecomdy-office.vercel.app/" isExternal>
            ecomdy-office.vercel.app <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Platform</Meta>
          <span>Web</span>
        </ListItem>
        <ListItem>
          <Meta>Stack</Meta>
          <span>Three.js, WebGL</span>
        </ListItem>
      </List>

      <LiveSceneEmbed
        src="https://ecomdy-office.vercel.app/"
        poster={posterEcomdyOffice}
        title="Ecomdy Office 3D"
      />
    </Container>
  </Layout>
)

export default Work
