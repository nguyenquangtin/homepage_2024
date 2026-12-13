import {
  Container,
  Link,
  List,
  ListItem
  // AspectRatio
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, WorkImage, Meta } from '../../components/work'
import imgShopware6 from '../../public/images/works/shopware6.png'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => (
  <Layout
    work={{
      role: 'contributor',
      publisher: 'Shopware AG',
      dateCreated: '2020',
      externalUrl: 'https://github.com/shopware/shopware',
      keywords: ['PHP', 'Symfony', 'Vue.js', 'Headless commerce', 'Open source']
    }}
    image={imgShopware6}
    title="Shopware 6"
    description="Shopware 6, the open headless commerce platform on Symfony and Vue.js. Tony contributed to the Admin Panel and premium themes with the core team in Germany."
  >
    <Container>
      <Title>
        Shopware 6 <Meta>2020–2022</Meta>
      </Title>
      <P>
        Shopware 6 is an open headless commerce platform, now powered by Symfony
        7 and Vue.js 3, that is used by thousands of shops and supported by a
        huge, worldwide community of developers, agencies and merchants.
      </P>
      <P>
        Tony contributed to the Admin Panel and some premium themes for Shopware
        6 while working with the Core team in Schöppingen, Germany.
      </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Website</Meta>
          <Link href="https://www.shopware.com/en/" isExternal>
            shopware.com <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>

        <ListItem>
          <Meta>Source code</Meta>
          <Link href="https://github.com/shopware/shopware" isExternal>
            github.com/shopware/shopware <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>

        <ListItem>
          <Meta>Platform</Meta>
          <span>Web</span>
        </ListItem>
        <ListItem>
          <Meta>Stack</Meta>
          <span>PHP, Symfony 5, Vue.js 2</span>
        </ListItem>
      </List>

      <WorkImage src={imgShopware6} alt="Shopware 6" />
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
