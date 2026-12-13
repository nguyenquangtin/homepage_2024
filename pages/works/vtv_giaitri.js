import { Container, Link, List, ListItem } from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, WorkImage, Meta } from '../../components/work'
import imgVtv from '../../public/images/works/vtv_giaitri.png'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => (
  <Layout
    work={{
      role: 'contributor',
      publisher: 'Vietnam Television (VTV)',
      dateCreated: '2018',
      keywords: ['Django', 'React', 'Swift', 'Kotlin', 'Tizen', 'Streaming']
    }}
    image={imgVtv}
    title="VTV Giải Trí"
    description="VTV Giải Trí (VTV Entertainment), the Vietnam Television app for exclusive entertainment content, later merged into VTV Go."
  >
    <Container>
      <Title>
        VTV Giải Trí <Meta>2018–2019</Meta>
      </Title>
      <P>
        VTV Giải Trí (VTV Entertainment) was Vietnam Television&apos;s app for
        its entertainment shows, dramas and exclusive content, on the web, iOS,
        Android and Samsung Tizen smart TVs.
      </P>
      <P>
        Tony led product and frontend for the app at Dotmark Connect (ADT
        Group). In 2023 it was merged into VTV Go, Vietnam Television&apos;s
        official app.
      </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Website</Meta>
          <Link href="https://vtvgo.vn/" isExternal>
            vtvgo.vn <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>

        <ListItem>
          <Meta>Youtube</Meta>
          <Link
            href="https://www.youtube.com/channel/UCuJ5k3GndbHnXLYyiIR6Z8Q"
            isExternal
          >
            VTV Giải Trí Official <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>

        <ListItem>
          <Meta>Platform</Meta>
          <span>Web, iOS, Android, Tizen</span>
        </ListItem>
        <ListItem>
          <Meta>Stack</Meta>
          <span>
            Django, React, Swift, Kotlin, Tizen SDK, Redis, Nginx, Docker
          </span>
        </ListItem>
      </List>

      <WorkImage src={imgVtv} alt="VTV Giải Trí" />
    </Container>
  </Layout>
)

export default Work
