import { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, TrendingUp, Users, Factory } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface CityEmission {
  id: string;
  name: string;
  region: string;
  coordinates: [number, number];
  annualCo2: number;
  population: number;
  perCapitaCo2: number;
  mainSources: string[];
  level: string;
}

const citiesData: CityEmission[] = [
  { id: '1', name: 'Delhi', region: 'North', coordinates: [28.6139, 77.2090], annualCo2: 45.2, population: 32900000, perCapitaCo2: 1.37, mainSources: ['Transportation', 'Industry', 'Power Plants'], level: 'Very High' },
  { id: '2', name: 'Mumbai', region: 'West', coordinates: [19.0760, 72.8777], annualCo2: 38.5, population: 20700000, perCapitaCo2: 1.86, mainSources: ['Industry', 'Transportation', 'Residential'], level: 'Very High' },
  { id: '3', name: 'Kolkata', region: 'East', coordinates: [22.5726, 88.3639], annualCo2: 28.3, population: 15100000, perCapitaCo2: 1.87, mainSources: ['Industry', 'Power Plants', 'Transportation'], level: 'High' },
  { id: '4', name: 'Chennai', region: 'South', coordinates: [13.0827, 80.2707], annualCo2: 24.7, population: 11500000, perCapitaCo2: 2.15, mainSources: ['Industry', 'Transportation', 'Power Plants'], level: 'High' },
  { id: '5', name: 'Bangalore', region: 'South', coordinates: [12.9716, 77.5946], annualCo2: 22.1, population: 13600000, perCapitaCo2: 1.62, mainSources: ['Transportation', 'Industry', 'Residential'], level: 'High' },
  { id: '6', name: 'Hyderabad', region: 'South', coordinates: [17.3850, 78.4867], annualCo2: 19.8, population: 10500000, perCapitaCo2: 1.89, mainSources: ['Industry', 'Transportation', 'Power Plants'], level: 'High' },
  { id: '7', name: 'Ahmedabad', region: 'West', coordinates: [23.0225, 72.5714], annualCo2: 16.4, population: 8450000, perCapitaCo2: 1.94, mainSources: ['Industry', 'Transportation', 'Residential'], level: 'Medium' },
  { id: '8', name: 'Pune', region: 'West', coordinates: [18.5204, 73.8567], annualCo2: 14.2, population: 7700000, perCapitaCo2: 1.84, mainSources: ['Transportation', 'Industry', 'Residential'], level: 'Medium' },
  { id: '9', name: 'Surat', region: 'West', coordinates: [21.1702, 72.8311], annualCo2: 13.8, population: 7100000, perCapitaCo2: 1.94, mainSources: ['Industry', 'Transportation', 'Power Plants'], level: 'Medium' },
  { id: '10', name: 'Jaipur', region: 'North', coordinates: [26.9124, 75.7873], annualCo2: 11.5, population: 3900000, perCapitaCo2: 2.95, mainSources: ['Transportation', 'Industry', 'Residential'], level: 'Medium' },
  { id: '11', name: 'Lucknow', region: 'North', coordinates: [26.8467, 80.9462], annualCo2: 10.2, population: 3400000, perCapitaCo2: 3.00, mainSources: ['Transportation', 'Industry', 'Residential'], level: 'Medium' },
  { id: '12', name: 'Kanpur', region: 'North', coordinates: [26.4499, 80.3319], annualCo2: 9.8, population: 3200000, perCapitaCo2: 3.06, mainSources: ['Industry', 'Transportation', 'Power Plants'], level: 'Medium' },
  { id: '13', name: 'Nagpur', region: 'West', coordinates: [21.1458, 79.0882], annualCo2: 8.7, population: 2700000, perCapitaCo2: 3.22, mainSources: ['Industry', 'Transportation', 'Power Plants'], level: 'Medium' },
  { id: '14', name: 'Indore', region: 'Central', coordinates: [22.7196, 75.8577], annualCo2: 8.1, population: 3300000, perCapitaCo2: 2.45, mainSources: ['Industry', 'Transportation', 'Residential'], level: 'Medium' },
  { id: '15', name: 'Bhopal', region: 'Central', coordinates: [23.2599, 77.4126], annualCo2: 6.9, population: 2400000, perCapitaCo2: 2.88, mainSources: ['Transportation', 'Industry', 'Residential'], level: 'Low' },
  { id: '16', name: 'Visakhapatnam', region: 'South', coordinates: [17.6868, 83.2185], annualCo2: 7.5, population: 2200000, perCapitaCo2: 3.41, mainSources: ['Industry', 'Power Plants', 'Transportation'], level: 'Medium' },
  { id: '17', name: 'Patna', region: 'East', coordinates: [25.5941, 85.1376], annualCo2: 6.2, population: 2300000, perCapitaCo2: 2.70, mainSources: ['Transportation', 'Industry', 'Residential'], level: 'Low' },
  { id: '18', name: 'Kochi', region: 'South', coordinates: [9.9312, 76.2673], annualCo2: 5.8, population: 2100000, perCapitaCo2: 2.76, mainSources: ['Transportation', 'Industry', 'Residential'], level: 'Low' },
  { id: '19', name: 'Coimbatore', region: 'South', coordinates: [11.0168, 76.9558], annualCo2: 5.4, population: 2200000, perCapitaCo2: 2.45, mainSources: ['Industry', 'Transportation', 'Residential'], level: 'Low' },
  { id: '20', name: 'Chandigarh', region: 'North', coordinates: [30.7333, 76.7794], annualCo2: 4.9, population: 1200000, perCapitaCo2: 4.08, mainSources: ['Transportation', 'Residential', 'Industry'], level: 'Low' },
  { id: '21', name: 'Guwahati', region: 'Northeast', coordinates: [26.1445, 91.7362], annualCo2: 3.8, population: 1100000, perCapitaCo2: 3.45, mainSources: ['Transportation', 'Residential', 'Industry'], level: 'Low' },
  { id: '22', name: 'Bhubaneswar', region: 'East', coordinates: [20.2961, 85.8245], annualCo2: 3.5, population: 1000000, perCapitaCo2: 3.50, mainSources: ['Transportation', 'Industry', 'Residential'], level: 'Low' },
  { id: '23', name: 'Raipur', region: 'Central', coordinates: [21.2514, 81.6296], annualCo2: 4.2, population: 1200000, perCapitaCo2: 3.50, mainSources: ['Industry', 'Power Plants', 'Transportation'], level: 'Low' },
  { id: '24', name: 'Ranchi', region: 'East', coordinates: [23.3441, 85.3096], annualCo2: 3.2, population: 1200000, perCapitaCo2: 2.67, mainSources: ['Industry', 'Transportation', 'Residential'], level: 'Low' },
];

const getColor = (level: string) => {
  switch (level) {
    case 'Very High': return '#ef4444';
    case 'High': return '#f97316';
    case 'Medium': return '#eab308';
    case 'Low': return '#22c55e';
    default: return '#6b7280';
  }
};

const getRadius = (emissions: number) => {
  return Math.sqrt(emissions) * 3;
};

export default function IndiaEmissionsMap() {
  const [selectedCity, setSelectedCity] = useState<CityEmission | null>(null);

  const totalCities = citiesData.length;
  const totalEmissions = citiesData.reduce((sum, city) => sum + city.annualCo2, 0);
  const avgPerCapita = citiesData.reduce((sum, city) => sum + city.perCapitaCo2, 0) / citiesData.length;
  const topCities = [...citiesData].sort((a, b) => b.annualCo2 - a.annualCo2).slice(0, 10);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">India Emissions Map</h2>
        <p className="text-gray-600">Interactive visualization of carbon emissions across major Indian cities</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Cities Tracked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{totalCities}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Emissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{totalEmissions.toFixed(1)}M t</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Per Capita</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{avgPerCapita.toFixed(2)}t</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            Emissions Map
          </CardTitle>
          <CardDescription>
            Circle size represents total emissions • Color indicates emission level
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-96 rounded-lg overflow-hidden border-2 border-gray-200">
            <MapContainer
              center={[20.5937, 78.9629]}
              zoom={5}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {citiesData.map((city) => (
                <CircleMarker
                  key={city.id}
                  center={city.coordinates}
                  radius={getRadius(city.annualCo2)}
                  fillColor={getColor(city.level)}
                  color={getColor(city.level)}
                  weight={2}
                  opacity={0.8}
                  fillOpacity={0.4}
                  eventHandlers={{
                    click: () => setSelectedCity(city),
                  }}
                >
                  <Popup>
                    <div className="p-2">
                      <h3 className="font-bold text-lg mb-2">{city.name}</h3>
                      <div className="space-y-1 text-sm">
                        <p><strong>Region:</strong> {city.region}</p>
                        <p><strong>Annual CO₂:</strong> {city.annualCo2}M tonnes</p>
                        <p><strong>Population:</strong> {(city.population / 1000000).toFixed(1)}M</p>
                        <p><strong>Per Capita:</strong> {city.perCapitaCo2}t CO₂e</p>
                        <p><strong>Main Sources:</strong></p>
                        <ul className="list-disc list-inside">
                          {city.mainSources.map((source, idx) => (
                            <li key={idx}>{source}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>

          <div className="mt-4 flex items-center gap-4 flex-wrap">
            <div className="text-sm font-semibold">Emission Levels:</div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <span className="text-sm">Low</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
              <span className="text-sm">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-orange-500"></div>
              <span className="text-sm">High</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500"></div>
              <span className="text-sm">Very High</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedCity && (
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl">{selectedCity.name}</CardTitle>
                <CardDescription className="text-base mt-1">{selectedCity.region} India</CardDescription>
              </div>
              <Badge style={{ backgroundColor: getColor(selectedCity.level) }} className="text-white">
                {selectedCity.level}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Factory className="w-4 h-4 text-red-600" />
                  <div className="text-xs text-gray-600">Annual CO₂</div>
                </div>
                <div className="text-2xl font-bold text-red-600">{selectedCity.annualCo2}M t</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-blue-600" />
                  <div className="text-xs text-gray-600">Population</div>
                </div>
                <div className="text-2xl font-bold text-blue-600">
                  {(selectedCity.population / 1000000).toFixed(1)}M
                </div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-orange-600" />
                  <div className="text-xs text-gray-600">Per Capita</div>
                </div>
                <div className="text-2xl font-bold text-orange-600">{selectedCity.perCapitaCo2}t</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-4 h-4 text-green-600" />
                  <div className="text-xs text-gray-600">Coordinates</div>
                </div>
                <div className="text-sm font-semibold text-green-600">
                  {selectedCity.coordinates[0].toFixed(2)}, {selectedCity.coordinates[1].toFixed(2)}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold mb-2">Main Emission Sources:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedCity.mainSources.map((source, idx) => (
                  <Badge key={idx} variant="outline" className="bg-gray-50">
                    {source}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Top 10 Highest Emitting Cities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {topCities.map((city, index) => (
              <div
                key={city.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
                onClick={() => setSelectedCity(city)}
              >
                <div className="flex items-center gap-3">
                  <div className="text-lg font-bold text-gray-400 w-6">{index + 1}</div>
                  <div>
                    <div className="font-semibold">{city.name}</div>
                    <div className="text-sm text-gray-600">{city.region}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-red-600">{city.annualCo2}M t</div>
                  <div className="text-sm text-gray-600">{city.perCapitaCo2}t per capita</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
