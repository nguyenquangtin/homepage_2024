import {
  Container,
  Link,
  List,
  ListItem
  // AspectRatio
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, WorkImage, Meta } from '../../components/work'
import imgLaravue from '../../public/images/works/laravue.png'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => (
  <Layout
    work={{
      role: 'contributor',
      dateCreated: '2020',
      externalUrl: 'https://github.com/tuandm/laravue',
      keywords: ['Laravel', 'Vue.js', 'Element UI', 'Open source']
    }}
    image={imgLaravue}
    title="Laravue"
    description="Laravue, an open-source admin dashboard combining Laravel, Vue.js and the Element UI toolkit as a full-stack starting point."
  >
    <Container>
      <Title>
        Laravue <Meta>2020–2021</Meta>
      </Title>
      <P>
        Laravue (pronounced /&apos;larəvjuː/) is an admin dashboard that
        combines Laravel, Vue.js and the Element UI toolkit.
      </P>
      <P>
        Inspired by vue-element-admin, it uses Laravel for the backend and
        Vue.js for the frontend as a full-stack starting point. Tony was an
        open-source contributor to the project.
      </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Source code</Meta>
          <Link href="https://github.com/tuandm/laravue" isExternal>
            github.com/tuandm/laravue <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>

        <ListItem>
          <Meta>Platform</Meta>
          <span>Web</span>
        </ListItem>
        <ListItem>
          <Meta>Stack</Meta>
          <span>Laravel, Vue.js</span>
        </ListItem>
      </List>

      <WorkImage src={imgLaravue} alt="Laravue" />
      {/* <AspectRatio maxW="640px" ratio={1.7} my={4}>
        <iframe
          src="https://www.youtube.com/embed/-qBavwqc_mY"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </AspectRatio> */}
    </Container>
  </Layout>
)

export default Work
