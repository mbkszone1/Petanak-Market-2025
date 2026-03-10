var wms_layers = [];


        var lyr_GoogleSatelite_0 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_PetanakMarketTree_1 = new ol.format.GeoJSON();
var features_PetanakMarketTree_1 = format_PetanakMarketTree_1.readFeatures(json_PetanakMarketTree_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetanakMarketTree_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetanakMarketTree_1.addFeatures(features_PetanakMarketTree_1);
var lyr_PetanakMarketTree_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetanakMarketTree_1, 
                style: style_PetanakMarketTree_1,
                popuplayertitle: 'Petanak Market Tree',
                interactive: true,
                title: '<img src="styles/legend/PetanakMarketTree_1.png" /> Petanak Market Tree'
            });

lyr_GoogleSatelite_0.setVisible(true);lyr_PetanakMarketTree_1.setVisible(true);
var layersList = [lyr_GoogleSatelite_0,lyr_PetanakMarketTree_1];
lyr_PetanakMarketTree_1.set('fieldAliases', {'tree size': 'tree size', 'code': 'code', });
lyr_PetanakMarketTree_1.set('fieldImages', {'tree size': '', 'code': '', });
lyr_PetanakMarketTree_1.set('fieldLabels', {'tree size': 'no label', 'code': 'inline label - always visible', });
lyr_PetanakMarketTree_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});