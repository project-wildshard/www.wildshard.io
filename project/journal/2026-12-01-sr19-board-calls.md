# SR19: Jake's three board calls

- Jake, 2026-12-01, answered the three calls on the site board: keep PS5
  in the opening line, show the zone briefs' "Think Dune, Zelda" sentences,
  and make room in the phone bar.
- The phone bar now fits Play, Build, The MMO and Map beside both tabs at
  402 wide (19 px spare in Chromium and WebKit) by trimming padding and a
  point of type; under 400 wide the links still scroll with the fade.
  A home e2e fails when any bar link sits outside the bar.
- The zone sentences on home and Play now run through each brief's "Think"
  sentence (Nine Dragon Stack carries the two sentences between). A unit
  test fails when a clean room line stops before it.
