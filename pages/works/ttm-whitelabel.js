import {
  Container,
  Link,
  List,
  ListItem
  // AspectRatio
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, WorkImage, Meta } from '../../components/work'
import imgTTMW from '../../public/images/works/ttm_w.png'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => (
  <Layout
    work={{
      role: 'contributor',
      publisher: 'Ecomdy Media',
      dateCreated: '2022',
      keywords: [
        'Node.js',
        'Vue.js',
        'Stripe',
        'TikTok API',
        'Docker',
        'Kubernetes',
        'White label'
      ]
    }}
    image={imgTTMW}
    title="TikTok Management White Label"
    description="TTM White Label: the TikTok ads management system from Ecomdy Media, rebranded for marketing agencies that run TikTok ads for their own clients."
  >
    <Container>
      <Title>
        TikTok Management White Label <Meta>2022–present</Meta>
      </Title>
      <P>
        TikTok Management rebranded for marketing agencies that run TikTok ads
        for their own clients, under their own name. It is still in continuous
        development in 2026.
      </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Website</Meta>
          <Link href="https://tiktok.ecomdymedia.com/" isExternal>
            tiktok.ecomdymedia.com <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>

        <ListItem>
          <Meta>Platform</Meta>
          <span>Web</span>
        </ListItem>
        <ListItem>
          <Meta>Stack</Meta>
          <span>
            Node.js, Vue.js, Stripe, TikTok API, Docker, Kubernetes, Nginx
          </span>
        </ListItem>
        <ListItem>
          <Meta>Features</Meta>
          <Link
            href="https://www.tiktok.com/business/en-US/inspiration/ecomdy-media"
            isExternal
          >
            Ecomdy Media | TikTok for Business Case Study
            <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
      </List>

      <WorkImage src={imgTTMW} alt="TikTok Ads Management by Ecomdy" />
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
