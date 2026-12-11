module.exports = {
  title: 'Git Pills',
  description: 'Just playing around with Git.',
  lang: 'en-US',
  base: '/git-pills/',
  themeConfig: {
    repo: 'guidesmiths/git-pills',
    docsDir: 'docs',
    docsBranch: 'main',
    editLinks: true,
    editLinkText: 'Edit this page on GitHub',
    lastUpdated: 'Last Updated',

    // algolia: {
    //   apiKey: '',
    //   indexName: 'vitepress'
    // },


    nav: [
      { text: 'Home', link: '/', activeMatch: '^/$|^/git-pills/' },
      { text: 'Pills', link: '/pills/', activeMatch: '^/pills/' },
      { text: 'How to', link: '/how-to/', activeMatch: '/how-to/' },
    ]
  },
  markdown: {
    lineNumbers: true
  }
}
