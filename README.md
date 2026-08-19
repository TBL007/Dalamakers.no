# Dalamakers.no
nettsiden til Dalamakers

# ideer
## public
- maskin statuser (i bruk eller ikke, hvem? tid igjen?)
- vipps går direkte til link (app)
- kameraer(maskiner)
## admin (muligens egen app)
- kameraer (ute)
- dør åpning
- snakking?
- ### medlemer
- legge til og fjerne medlemer (dørtilgang osv)
- liste med medlemer og når de har vært der
  
  # todo
  
  - jobbe på dørklokke shizzle
  - prøve å få kamera feed og miulighet til å åpne dør på website med logging og login ellr hva faen idk at this point bare gi opp ellr no
  
  ## wip
   - prøve å legge til statuser med video / semi live bilde feed done ndi streaming
   - legge til resten av printerne og maskinene finne api keys til i3 bla bla enne
# setup
## printer
- set opp
```.env
PRINTERS=Xl_5 # komma separert liste

# legg til disse for hver av printerne
PRINTER_XL_5_URL=http://192.168.2.107 # ip til printer
PRINTER_XL_5_API_KEY=pNUieJGB5S4LkpA # prusa link api key finnes på prusa connect 
```

### video
- legg til stream på ndi
- legg til obs stream fra ndi til mediamtx med navn til printer   /maskin får se
