var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_boundary_administrative_Gondokusuman_1 = new ol.format.GeoJSON();
var features_boundary_administrative_Gondokusuman_1 = format_boundary_administrative_Gondokusuman_1.readFeatures(json_boundary_administrative_Gondokusuman_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_boundary_administrative_Gondokusuman_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_boundary_administrative_Gondokusuman_1.addFeatures(features_boundary_administrative_Gondokusuman_1);
var lyr_boundary_administrative_Gondokusuman_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_boundary_administrative_Gondokusuman_1, 
                style: style_boundary_administrative_Gondokusuman_1,
                popuplayertitle: 'boundary_administrative_Gondokusuman',
                interactive: true,
                title: '<img src="styles/legend/boundary_administrative_Gondokusuman_1.png" /> boundary_administrative_Gondokusuman'
            });
var format_highway_Gondokusuman_2 = new ol.format.GeoJSON();
var features_highway_Gondokusuman_2 = format_highway_Gondokusuman_2.readFeatures(json_highway_Gondokusuman_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_highway_Gondokusuman_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_highway_Gondokusuman_2.addFeatures(features_highway_Gondokusuman_2);
var lyr_highway_Gondokusuman_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_highway_Gondokusuman_2, 
                style: style_highway_Gondokusuman_2,
                popuplayertitle: 'highway_Gondokusuman',
                interactive: true,
                title: '<img src="styles/legend/highway_Gondokusuman_2.png" /> highway_Gondokusuman'
            });
var format_Jangkauan_Ambulance_2KM_Rapi_3 = new ol.format.GeoJSON();
var features_Jangkauan_Ambulance_2KM_Rapi_3 = format_Jangkauan_Ambulance_2KM_Rapi_3.readFeatures(json_Jangkauan_Ambulance_2KM_Rapi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jangkauan_Ambulance_2KM_Rapi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jangkauan_Ambulance_2KM_Rapi_3.addFeatures(features_Jangkauan_Ambulance_2KM_Rapi_3);
var lyr_Jangkauan_Ambulance_2KM_Rapi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jangkauan_Ambulance_2KM_Rapi_3, 
                style: style_Jangkauan_Ambulance_2KM_Rapi_3,
                popuplayertitle: 'Jangkauan_Ambulance_2KM_Rapi',
                interactive: true,
                title: '<img src="styles/legend/Jangkauan_Ambulance_2KM_Rapi_3.png" /> Jangkauan_Ambulance_2KM_Rapi'
            });
var format_Jangkauan_Ambulance_1KM_Rapih_4 = new ol.format.GeoJSON();
var features_Jangkauan_Ambulance_1KM_Rapih_4 = format_Jangkauan_Ambulance_1KM_Rapih_4.readFeatures(json_Jangkauan_Ambulance_1KM_Rapih_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jangkauan_Ambulance_1KM_Rapih_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jangkauan_Ambulance_1KM_Rapih_4.addFeatures(features_Jangkauan_Ambulance_1KM_Rapih_4);
var lyr_Jangkauan_Ambulance_1KM_Rapih_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jangkauan_Ambulance_1KM_Rapih_4, 
                style: style_Jangkauan_Ambulance_1KM_Rapih_4,
                popuplayertitle: 'Jangkauan_Ambulance_1KM_Rapih',
                interactive: true,
                title: '<img src="styles/legend/Jangkauan_Ambulance_1KM_Rapih_4.png" /> Jangkauan_Ambulance_1KM_Rapih'
            });
var format_Shortest_path_5 = new ol.format.GeoJSON();
var features_Shortest_path_5 = format_Shortest_path_5.readFeatures(json_Shortest_path_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Shortest_path_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Shortest_path_5.addFeatures(features_Shortest_path_5);
var lyr_Shortest_path_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Shortest_path_5, 
                style: style_Shortest_path_5,
                popuplayertitle: 'Shortest_path',
                interactive: true,
                title: '<img src="styles/legend/Shortest_path_5.png" /> Shortest_path'
            });
var format_amenity_hospital_Gondokusuman_6 = new ol.format.GeoJSON();
var features_amenity_hospital_Gondokusuman_6 = format_amenity_hospital_Gondokusuman_6.readFeatures(json_amenity_hospital_Gondokusuman_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_amenity_hospital_Gondokusuman_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_amenity_hospital_Gondokusuman_6.addFeatures(features_amenity_hospital_Gondokusuman_6);
var lyr_amenity_hospital_Gondokusuman_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_amenity_hospital_Gondokusuman_6, 
                style: style_amenity_hospital_Gondokusuman_6,
                popuplayertitle: 'amenity_hospital_Gondokusuman',
                interactive: true,
                title: '<img src="styles/legend/amenity_hospital_Gondokusuman_6.png" /> amenity_hospital_Gondokusuman'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_boundary_administrative_Gondokusuman_1.setVisible(true);lyr_highway_Gondokusuman_2.setVisible(true);lyr_Jangkauan_Ambulance_2KM_Rapi_3.setVisible(true);lyr_Jangkauan_Ambulance_1KM_Rapih_4.setVisible(true);lyr_Shortest_path_5.setVisible(true);lyr_amenity_hospital_Gondokusuman_6.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_boundary_administrative_Gondokusuman_1,lyr_highway_Gondokusuman_2,lyr_Jangkauan_Ambulance_2KM_Rapi_3,lyr_Jangkauan_Ambulance_1KM_Rapih_4,lyr_Shortest_path_5,lyr_amenity_hospital_Gondokusuman_6];
lyr_boundary_administrative_Gondokusuman_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'boundary': 'boundary', 'postal_cod': 'postal_cod', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'type': 'type', 'name': 'name', 'admin_leve': 'admin_leve', });
lyr_highway_Gondokusuman_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'constructi': 'constructi', 'traffic_si': 'traffic_si', 'button_ope': 'button_ope', 'maxweight_': 'maxweight_', 'crossing_i': 'crossing_i', 'tunnel': 'tunnel', 'footway': 'footway', 'crossing_m': 'crossing_m', 'crossing': 'crossing', 'oneway_con': 'oneway_con', 'import': 'import', 'noname': 'noname', 'tracktype': 'tracktype', 'narrow': 'narrow', 'traffic_ca': 'traffic_ca', 'check_date': 'check_date', 'descriptio': 'descriptio', 'covered': 'covered', 'cycleway': 'cycleway', 'parking_ri': 'parking_ri', 'parking_le': 'parking_le', 'parking_la': 'parking_la', 'alt_name': 'alt_name', 'parking__1': 'parking__1', 'parking__2': 'parking__2', 'access': 'access', 'oneway_mot': 'oneway_mot', 'service': 'service', 'lane_marki': 'lane_marki', 'maxspeed_a': 'maxspeed_a', 'horse': 'horse', 'motor_vehi': 'motor_vehi', 'old_name': 'old_name', 'motorcar': 'motorcar', 'ele': 'ele', 'cycleway_l': 'cycleway_l', 'cycleway_b': 'cycleway_b', 'cycleway_1': 'cycleway_1', 'layer': 'layer', 'bridge': 'bridge', 'cycleway_r': 'cycleway_r', 'cycleway_2': 'cycleway_2', 'width': 'width', 'smoothness': 'smoothness', 'sidewalk': 'sidewalk', 'motorcycle': 'motorcycle', 'maxspeed_t': 'maxspeed_t', 'maxspeed': 'maxspeed', 'lit': 'lit', 'surface': 'surface', 'oneway': 'oneway', 'name_etymo': 'name_etymo', 'name_ety_1': 'name_ety_1', 'name': 'name', 'maxlength': 'maxlength', 'lanes': 'lanes', 'foot': 'foot', 'bicycle': 'bicycle', });
lyr_Jangkauan_Ambulance_2KM_Rapi_3.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'locked': 'locked', 'operator': 'operator', 'foot': 'foot', 'wikipedia': 'wikipedia', 'wikimedia_': 'wikimedia_', 'wikidata': 'wikidata', 'website': 'website', 'operator_t': 'operator_t', 'name': 'name', 'healthcare': 'healthcare', 'addr_full': 'addr_full', 'addr_city': 'addr_city', 'barrier': 'barrier', 'access': 'access', 'type': 'type', 'start': 'start', });
lyr_Jangkauan_Ambulance_1KM_Rapih_4.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'locked': 'locked', 'operator': 'operator', 'foot': 'foot', 'wikipedia': 'wikipedia', 'wikimedia_': 'wikimedia_', 'wikidata': 'wikidata', 'website': 'website', 'operator_t': 'operator_t', 'name': 'name', 'healthcare': 'healthcare', 'addr_full': 'addr_full', 'addr_city': 'addr_city', 'barrier': 'barrier', 'access': 'access', 'type': 'type', 'start': 'start', });
lyr_Shortest_path_5.set('fieldAliases', {'start': 'start', 'end': 'end', 'cost': 'cost', });
lyr_amenity_hospital_Gondokusuman_6.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'locked': 'locked', 'operator': 'operator', 'foot': 'foot', 'wikipedia': 'wikipedia', 'wikimedia_': 'wikimedia_', 'wikidata': 'wikidata', 'website': 'website', 'operator_t': 'operator_t', 'name': 'name', 'healthcare': 'healthcare', 'addr_full': 'addr_full', 'addr_city': 'addr_city', 'barrier': 'barrier', 'access': 'access', });
lyr_boundary_administrative_Gondokusuman_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'boundary': '', 'postal_cod': '', 'wikipedia': '', 'wikidata': '', 'type': '', 'name': '', 'admin_leve': '', });
lyr_highway_Gondokusuman_2.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'highway': '', 'constructi': '', 'traffic_si': '', 'button_ope': '', 'maxweight_': '', 'crossing_i': '', 'tunnel': '', 'footway': '', 'crossing_m': '', 'crossing': '', 'oneway_con': '', 'import': '', 'noname': '', 'tracktype': '', 'narrow': '', 'traffic_ca': '', 'check_date': '', 'descriptio': '', 'covered': '', 'cycleway': '', 'parking_ri': '', 'parking_le': '', 'parking_la': '', 'alt_name': '', 'parking__1': '', 'parking__2': '', 'access': '', 'oneway_mot': '', 'service': '', 'lane_marki': '', 'maxspeed_a': '', 'horse': '', 'motor_vehi': '', 'old_name': '', 'motorcar': '', 'ele': '', 'cycleway_l': '', 'cycleway_b': '', 'cycleway_1': '', 'layer': '', 'bridge': '', 'cycleway_r': '', 'cycleway_2': '', 'width': '', 'smoothness': '', 'sidewalk': '', 'motorcycle': '', 'maxspeed_t': '', 'maxspeed': '', 'lit': '', 'surface': '', 'oneway': '', 'name_etymo': '', 'name_ety_1': '', 'name': '', 'maxlength': '', 'lanes': '', 'foot': '', 'bicycle': '', });
lyr_Jangkauan_Ambulance_2KM_Rapi_3.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'locked': 'TextEdit', 'operator': 'TextEdit', 'foot': 'TextEdit', 'wikipedia': 'TextEdit', 'wikimedia_': 'TextEdit', 'wikidata': 'TextEdit', 'website': 'TextEdit', 'operator_t': 'TextEdit', 'name': 'TextEdit', 'healthcare': 'TextEdit', 'addr_full': 'TextEdit', 'addr_city': 'TextEdit', 'barrier': 'TextEdit', 'access': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_Jangkauan_Ambulance_1KM_Rapih_4.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'locked': 'TextEdit', 'operator': 'TextEdit', 'foot': 'TextEdit', 'wikipedia': 'TextEdit', 'wikimedia_': 'TextEdit', 'wikidata': 'TextEdit', 'website': 'TextEdit', 'operator_t': 'TextEdit', 'name': 'TextEdit', 'healthcare': 'TextEdit', 'addr_full': 'TextEdit', 'addr_city': 'TextEdit', 'barrier': 'TextEdit', 'access': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_Shortest_path_5.set('fieldImages', {'start': 'TextEdit', 'end': 'TextEdit', 'cost': 'TextEdit', });
lyr_amenity_hospital_Gondokusuman_6.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'amenity': '', 'locked': '', 'operator': '', 'foot': '', 'wikipedia': '', 'wikimedia_': '', 'wikidata': '', 'website': '', 'operator_t': '', 'name': '', 'healthcare': '', 'addr_full': '', 'addr_city': '', 'barrier': '', 'access': '', });
lyr_boundary_administrative_Gondokusuman_1.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'boundary': 'no label', 'postal_cod': 'no label', 'wikipedia': 'no label', 'wikidata': 'no label', 'type': 'no label', 'name': 'no label', 'admin_leve': 'no label', });
lyr_highway_Gondokusuman_2.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'constructi': 'no label', 'traffic_si': 'no label', 'button_ope': 'no label', 'maxweight_': 'no label', 'crossing_i': 'no label', 'tunnel': 'no label', 'footway': 'no label', 'crossing_m': 'no label', 'crossing': 'no label', 'oneway_con': 'no label', 'import': 'no label', 'noname': 'no label', 'tracktype': 'no label', 'narrow': 'no label', 'traffic_ca': 'no label', 'check_date': 'no label', 'descriptio': 'no label', 'covered': 'no label', 'cycleway': 'no label', 'parking_ri': 'no label', 'parking_le': 'no label', 'parking_la': 'no label', 'alt_name': 'no label', 'parking__1': 'no label', 'parking__2': 'no label', 'access': 'no label', 'oneway_mot': 'no label', 'service': 'no label', 'lane_marki': 'no label', 'maxspeed_a': 'no label', 'horse': 'no label', 'motor_vehi': 'no label', 'old_name': 'no label', 'motorcar': 'no label', 'ele': 'no label', 'cycleway_l': 'no label', 'cycleway_b': 'no label', 'cycleway_1': 'no label', 'layer': 'no label', 'bridge': 'no label', 'cycleway_r': 'no label', 'cycleway_2': 'no label', 'width': 'no label', 'smoothness': 'no label', 'sidewalk': 'no label', 'motorcycle': 'no label', 'maxspeed_t': 'no label', 'maxspeed': 'no label', 'lit': 'no label', 'surface': 'no label', 'oneway': 'no label', 'name_etymo': 'no label', 'name_ety_1': 'no label', 'name': 'no label', 'maxlength': 'no label', 'lanes': 'no label', 'foot': 'no label', 'bicycle': 'no label', });
lyr_Jangkauan_Ambulance_2KM_Rapi_3.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'locked': 'no label', 'operator': 'no label', 'foot': 'no label', 'wikipedia': 'no label', 'wikimedia_': 'no label', 'wikidata': 'no label', 'website': 'no label', 'operator_t': 'no label', 'name': 'no label', 'healthcare': 'no label', 'addr_full': 'no label', 'addr_city': 'no label', 'barrier': 'no label', 'access': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_Jangkauan_Ambulance_1KM_Rapih_4.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'locked': 'no label', 'operator': 'no label', 'foot': 'no label', 'wikipedia': 'no label', 'wikimedia_': 'no label', 'wikidata': 'no label', 'website': 'no label', 'operator_t': 'no label', 'name': 'no label', 'healthcare': 'no label', 'addr_full': 'no label', 'addr_city': 'no label', 'barrier': 'no label', 'access': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_Shortest_path_5.set('fieldLabels', {'start': 'no label', 'end': 'no label', 'cost': 'no label', });
lyr_amenity_hospital_Gondokusuman_6.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'locked': 'no label', 'operator': 'no label', 'foot': 'no label', 'wikipedia': 'no label', 'wikimedia_': 'inline label - always visible', 'wikidata': 'no label', 'website': 'no label', 'operator_t': 'no label', 'name': 'no label', 'healthcare': 'no label', 'addr_full': 'inline label - always visible', 'addr_city': 'no label', 'barrier': 'no label', 'access': 'no label', });
lyr_amenity_hospital_Gondokusuman_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});