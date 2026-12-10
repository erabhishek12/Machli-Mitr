# Simulation assumptions and scientific limitations

**Purpose:** demonstrate cause-and-effect concepts for a classroom or science exhibition. The coefficients below are illustrative, selected for a legible interactive response. The model is not calibrated against a particular farm, species life stage, stocking regime, sensor, or field trial. It is not a diagnostic, stocking, feed, dosing, mortality, or profitability recommendation.

## Initial illustrative state

| Variable | Starting value | Control range |
|---|---:|---:|
| pH | 7.4 | 0–14 |
| Water temperature | 28 °C | 5–45 °C |
| Dissolved oxygen (DO) | 6.5 mg/L | 0–15 mg/L |
| Turbidity | 38 NTU (demo control) | 0–500 |
| Total ammonia channel | 0.025 mg/L (demo) | 0–5 mg/L |
| Algae, pollution, feed, sunlight, aeration, water level | illustrative percentages | 0–100% |
| Fish population | 12 demonstration fish | 1–30 |

These are not universal target recommendations for Rohu, Catla, Mrigal, or any other species. Site, life stage, water chemistry, stocking density, weather, time of day, and measurement method matter.

## Implemented relationships

- **Temperature and oxygen saturation:** approximate freshwater oxygen saturation uses `14.6 − 0.39T + 0.004T²` (T in °C), bounded to 4–12 mg/L for the demonstration. It is not corrected for altitude, salinity, or pressure and should not be used as a field reference.
- **DO tendency:** a simple first-order aeration term proportional to the gap between DO and the approximate saturation value, plus/minus illustrative effects from algae daylight, fish count, feed, and pollution. The coefficients are selected to show gradual changes over the UI time step.
- **Organic load:** feed and pollution can gradually add total-ammonia and turbidity values; aeration and waste removal reduce some modelled loads. This is not a complete nitrogen-cycle or water-exchange model.
- **Ammonia interpretation:** the warning indicator estimates an un-ionized fraction using a temperature-dependent pKa approximation and current pH. It uses a demo total-ammonia channel, assumes simplified equilibrium, and omits alkalinity, ionic strength and accurate assay conversions. It is not a safe/unsafe ammonia test.
- **Fish response:** simplified accumulation and recovery of stress/health from modelled conditions; response includes a small species sensitivity multiplier (not validated). DO under a demonstration threshold affects modelled depth and oxygen-stress signals. Fish do not have validated body growth, disease, feeding, or survival equations.
- **Water appearance:** shader colour is driven by turbidity, algae, and pollution controls—not by pH. A click makes an animated ripple. The pH bar uses artificial educational colours and is not water appearance.
- **Rain / hot-day setting:** adds a small gradual temperature, turbidity or level perturbation. It does not represent a weather forecast or watershed model.
- **Water replacement:** immediately starts an illustrative dilution step for some controls; it does not model source-water quality or safe exchange rates.
- **Business calculator:** user-editable planning arithmetic with an assumed ₹75,000 fixed launch cost; outputs are estimates, not a quote, verified sales, guaranteed return, or evidence of demand.

## Warning logic

A compact demo warning score combines categorical flags for pH, DO, temperature, estimated un-ionized ammonia, and pollution. Green means only that the model's selected tracked flags are not tripped; it does **not** mean the pond is safe. The dashboard explicitly calls this an educational status and notes that pH and temperature alone are insufficient. Real aquaculture decisions can also need alkalinity, hardness, salinity, nitrite, pathogens, water-source history, fish behaviour, and calibrated measurement.

## Key limits / do not infer

- The simulator does not validate the Machli Mitr physical prototype or any actual sensor measurement.
- No numerical survival, production, yield, or loss-prevention guarantee is made.
- No chemical pH correction or real pond dosing is prescribed.
- A small demonstration aerator/kit view is not an engineered farm installation.
- Rohu, Catla, and Mrigal in the scene are stylized procedural meshes, not taxonomic identification models.

## References (accessed 10 Dec 2026)

1. ICAR–Central Institute of Freshwater Aquaculture (CIFA), official institute portal and extension resources: https://cifa.nic.in/
2. ICAR–CMFRI, *Training Manual Series No. 28* (2022), Chapter 4: https://eprints.cmfri.org.in/16919/1/ICAR-%20CMFRI%20Training%20Manual%20Series%20No.%2028_2022_Chapter%204.pdf
3. Bag, N., Moulick, S. & Mal, B. C. (2016), “Effect of stocking density on water and soil quality, growth, production and profitability of farming Indian major carps,” *Indian Journal of Fisheries* 63(3): https://epubs.icar.org.in/index.php/IJF/article/view/31448
4. ICAR–Central Coastal Agricultural Research Institute, *Extension Folder No. 69: Composite Fish Culture* (2014): https://ccari.res.in/Extension%20Folder%20No.%2069.pdf

These sources provide background and ranges, not validation of this app's coefficients. Refer to current local fisheries extension guidance and qualified aquaculture practitioners for real decisions.
