const config = ({
  testDir:'./tests',
  timeout:60*1000,
  expect:{
    timeout:50*1000
  },
  reporter:'html',
  use:{
    browserName:'chromium',
    headless:false,
    screenshot:'on',
    video:'on',
    trace:'on'
    
  },
})

module.exports = config