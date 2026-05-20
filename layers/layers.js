var wms_layers = [];

var format_Penggunaan_Lahan_0 = new ol.format.GeoJSON();
var features_Penggunaan_Lahan_0 = format_Penggunaan_Lahan_0.readFeatures(json_Penggunaan_Lahan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Penggunaan_Lahan_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Penggunaan_Lahan_0.addFeatures(features_Penggunaan_Lahan_0);
var lyr_Penggunaan_Lahan_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Penggunaan_Lahan_0, 
                style: style_Penggunaan_Lahan_0,
                popuplayertitle: 'Penggunaan_Lahan',
                interactive: true,
                title: '<img src="styles/legend/Penggunaan_Lahan_0.png" /> Penggunaan_Lahan'
            });
var format_AREAPUBLIK400M_1 = new ol.format.GeoJSON();
var features_AREAPUBLIK400M_1 = format_AREAPUBLIK400M_1.readFeatures(json_AREAPUBLIK400M_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREAPUBLIK400M_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREAPUBLIK400M_1.addFeatures(features_AREAPUBLIK400M_1);
var lyr_AREAPUBLIK400M_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREAPUBLIK400M_1, 
                style: style_AREAPUBLIK400M_1,
                popuplayertitle: 'AREA PUBLIK 400M',
                interactive: true,
                title: '<img src="styles/legend/AREAPUBLIK400M_1.png" /> AREA PUBLIK 400M'
            });
var format_AREAKOMERSIAL400M_2 = new ol.format.GeoJSON();
var features_AREAKOMERSIAL400M_2 = format_AREAKOMERSIAL400M_2.readFeatures(json_AREAKOMERSIAL400M_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREAKOMERSIAL400M_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREAKOMERSIAL400M_2.addFeatures(features_AREAKOMERSIAL400M_2);
var lyr_AREAKOMERSIAL400M_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREAKOMERSIAL400M_2, 
                style: style_AREAKOMERSIAL400M_2,
                popuplayertitle: 'AREA KOMERSIAL 400M',
                interactive: true,
                title: '<img src="styles/legend/AREAKOMERSIAL400M_2.png" /> AREA KOMERSIAL 400M'
            });
var format_AREAPERMUKIMAN800M_3 = new ol.format.GeoJSON();
var features_AREAPERMUKIMAN800M_3 = format_AREAPERMUKIMAN800M_3.readFeatures(json_AREAPERMUKIMAN800M_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREAPERMUKIMAN800M_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREAPERMUKIMAN800M_3.addFeatures(features_AREAPERMUKIMAN800M_3);
var lyr_AREAPERMUKIMAN800M_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREAPERMUKIMAN800M_3, 
                style: style_AREAPERMUKIMAN800M_3,
                popuplayertitle: 'AREA PERMUKIMAN 800M',
                interactive: true,
                title: '<img src="styles/legend/AREAPERMUKIMAN800M_3.png" /> AREA PERMUKIMAN 800M'
            });
var format_Halte_4 = new ol.format.GeoJSON();
var features_Halte_4 = format_Halte_4.readFeatures(json_Halte_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_4.addFeatures(features_Halte_4);
var lyr_Halte_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Halte_4, 
                style: style_Halte_4,
                popuplayertitle: 'Halte',
                interactive: true,
                title: '<img src="styles/legend/Halte_4.png" /> Halte'
            });

lyr_Penggunaan_Lahan_0.setVisible(true);lyr_AREAPUBLIK400M_1.setVisible(true);lyr_AREAKOMERSIAL400M_2.setVisible(true);lyr_AREAPERMUKIMAN800M_3.setVisible(true);lyr_Halte_4.setVisible(true);
var layersList = [lyr_Penggunaan_Lahan_0,lyr_AREAPUBLIK400M_1,lyr_AREAKOMERSIAL400M_2,lyr_AREAPERMUKIMAN800M_3,lyr_Halte_4];
lyr_Penggunaan_Lahan_0.set('fieldAliases', {'NAMZON': 'NAMZON', });
lyr_AREAPUBLIK400M_1.set('fieldAliases', {'Name': 'Name', 'NAMZON': 'NAMZON', 'LUAS JANGKAUAN': 'LUAS JANGKAUAN', 'PERSENTASE AREA TERLAYANI': 'PERSENTASE AREA TERLAYANI', });
lyr_AREAKOMERSIAL400M_2.set('fieldAliases', {'Name': 'Name', 'NAMZON': 'NAMZON', 'LUAS JANGKAUAN': 'LUAS JANGKAUAN', 'PERSENTASE AREA TERLAYANI': 'PERSENTASE AREA TERLAYANI', });
lyr_AREAPERMUKIMAN800M_3.set('fieldAliases', {'Name': 'Name', 'NAMZON': 'NAMZON', 'LUAS JANGKAUAN': 'LUAS JANGKAUAN', 'PERSENTASE AREA TERLAYANI': 'PERSENTASE AREA TERLAYANI', });
lyr_Halte_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'REMARK': 'REMARK', });
lyr_Penggunaan_Lahan_0.set('fieldImages', {'NAMZON': 'TextEdit', });
lyr_AREAPUBLIK400M_1.set('fieldImages', {'Name': 'TextEdit', 'NAMZON': 'TextEdit', 'LUAS JANGKAUAN': 'TextEdit', 'PERSENTASE AREA TERLAYANI': 'TextEdit', });
lyr_AREAKOMERSIAL400M_2.set('fieldImages', {'Name': '', 'NAMZON': '', 'LUAS JANGKAUAN': '', 'PERSENTASE AREA TERLAYANI': '', });
lyr_AREAPERMUKIMAN800M_3.set('fieldImages', {'Name': '', 'NAMZON': '', 'LUAS JANGKAUAN': '', 'PERSENTASE AREA TERLAYANI': '', });
lyr_Halte_4.set('fieldImages', {'OBJECTID': '', 'Name': '', 'REMARK': '', });
lyr_Penggunaan_Lahan_0.set('fieldLabels', {'NAMZON': 'no label', });
lyr_AREAPUBLIK400M_1.set('fieldLabels', {'Name': 'no label', 'NAMZON': 'no label', 'LUAS JANGKAUAN': 'inline label - always visible', 'PERSENTASE AREA TERLAYANI': 'inline label - always visible', });
lyr_AREAKOMERSIAL400M_2.set('fieldLabels', {'Name': 'no label', 'NAMZON': 'no label', 'LUAS JANGKAUAN': 'inline label - always visible', 'PERSENTASE AREA TERLAYANI': 'inline label - always visible', });
lyr_AREAPERMUKIMAN800M_3.set('fieldLabels', {'Name': 'no label', 'NAMZON': 'no label', 'LUAS JANGKAUAN': 'inline label - always visible', 'PERSENTASE AREA TERLAYANI': 'inline label - always visible', });
lyr_Halte_4.set('fieldLabels', {'OBJECTID': 'no label', 'Name': 'inline label - always visible', 'REMARK': 'no label', });
lyr_Halte_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});