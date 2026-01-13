var wms_layers = [];

var format_DesaRaharja_0 = new ol.format.GeoJSON();
var features_DesaRaharja_0 = format_DesaRaharja_0.readFeatures(json_DesaRaharja_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaRaharja_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaRaharja_0.addFeatures(features_DesaRaharja_0);
var lyr_DesaRaharja_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaRaharja_0, 
                style: style_DesaRaharja_0,
                popuplayertitle: 'Desa Raharja',
                interactive: true,
                title: '<img src="styles/legend/DesaRaharja_0.png" /> Desa Raharja'
            });
var format_SungaiDesaRaharja_1 = new ol.format.GeoJSON();
var features_SungaiDesaRaharja_1 = format_SungaiDesaRaharja_1.readFeatures(json_SungaiDesaRaharja_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SungaiDesaRaharja_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SungaiDesaRaharja_1.addFeatures(features_SungaiDesaRaharja_1);
var lyr_SungaiDesaRaharja_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SungaiDesaRaharja_1, 
                style: style_SungaiDesaRaharja_1,
                popuplayertitle: 'Sungai Desa Raharja',
                interactive: true,
                title: '<img src="styles/legend/SungaiDesaRaharja_1.png" /> Sungai Desa Raharja'
            });
var format_JalanDesaRaharja_2 = new ol.format.GeoJSON();
var features_JalanDesaRaharja_2 = format_JalanDesaRaharja_2.readFeatures(json_JalanDesaRaharja_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaRaharja_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaRaharja_2.addFeatures(features_JalanDesaRaharja_2);
var lyr_JalanDesaRaharja_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaRaharja_2, 
                style: style_JalanDesaRaharja_2,
                popuplayertitle: 'Jalan Desa Raharja',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaRaharja_2.png" /> Jalan Desa Raharja'
            });
var format_bangunanDesaRaharja_3 = new ol.format.GeoJSON();
var features_bangunanDesaRaharja_3 = format_bangunanDesaRaharja_3.readFeatures(json_bangunanDesaRaharja_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunanDesaRaharja_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunanDesaRaharja_3.addFeatures(features_bangunanDesaRaharja_3);
var lyr_bangunanDesaRaharja_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunanDesaRaharja_3, 
                style: style_bangunanDesaRaharja_3,
                popuplayertitle: 'bangunan Desa Raharja',
                interactive: true,
                title: '<img src="styles/legend/bangunanDesaRaharja_3.png" /> bangunan Desa Raharja'
            });
var format_KantoratauBalaiDesaRaharja_4 = new ol.format.GeoJSON();
var features_KantoratauBalaiDesaRaharja_4 = format_KantoratauBalaiDesaRaharja_4.readFeatures(json_KantoratauBalaiDesaRaharja_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KantoratauBalaiDesaRaharja_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KantoratauBalaiDesaRaharja_4.addFeatures(features_KantoratauBalaiDesaRaharja_4);
var lyr_KantoratauBalaiDesaRaharja_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KantoratauBalaiDesaRaharja_4, 
                style: style_KantoratauBalaiDesaRaharja_4,
                popuplayertitle: 'Kantor atau Balai Desa Raharja',
                interactive: true,
                title: '<img src="styles/legend/KantoratauBalaiDesaRaharja_4.png" /> Kantor atau Balai Desa Raharja'
            });
var format_MasjidAtauTempatIbadah_5 = new ol.format.GeoJSON();
var features_MasjidAtauTempatIbadah_5 = format_MasjidAtauTempatIbadah_5.readFeatures(json_MasjidAtauTempatIbadah_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MasjidAtauTempatIbadah_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MasjidAtauTempatIbadah_5.addFeatures(features_MasjidAtauTempatIbadah_5);
var lyr_MasjidAtauTempatIbadah_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MasjidAtauTempatIbadah_5, 
                style: style_MasjidAtauTempatIbadah_5,
                popuplayertitle: 'Masjid Atau Tempat Ibadah',
                interactive: true,
                title: '<img src="styles/legend/MasjidAtauTempatIbadah_5.png" /> Masjid Atau Tempat Ibadah'
            });

lyr_DesaRaharja_0.setVisible(true);lyr_SungaiDesaRaharja_1.setVisible(true);lyr_JalanDesaRaharja_2.setVisible(true);lyr_bangunanDesaRaharja_3.setVisible(true);lyr_KantoratauBalaiDesaRaharja_4.setVisible(true);lyr_MasjidAtauTempatIbadah_5.setVisible(true);
var layersList = [lyr_DesaRaharja_0,lyr_SungaiDesaRaharja_1,lyr_JalanDesaRaharja_2,lyr_bangunanDesaRaharja_3,lyr_KantoratauBalaiDesaRaharja_4,lyr_MasjidAtauTempatIbadah_5];
lyr_DesaRaharja_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_SungaiDesaRaharja_1.set('fieldAliases', {'id': 'id', 'nama_sngai': 'nama_sngai', 'keterangan': 'keterangan', });
lyr_JalanDesaRaharja_2.set('fieldAliases', {'id': 'id', 'nama_jalan': 'nama_jalan', 'Keterangan': 'Keterangan', });
lyr_bangunanDesaRaharja_3.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'keterangan': 'keterangan', });
lyr_KantoratauBalaiDesaRaharja_4.set('fieldAliases', {'id': 'id', 'nama_kntr': 'nama_kntr', 'keterangan': 'keterangan', });
lyr_MasjidAtauTempatIbadah_5.set('fieldAliases', {'id': 'id', 'nama_msj': 'nama_msj', 'keterangan': 'keterangan', 'foto': 'foto', });
lyr_DesaRaharja_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_SungaiDesaRaharja_1.set('fieldImages', {'id': 'TextEdit', 'nama_sngai': 'TextEdit', 'keterangan': 'TextEdit', });
lyr_JalanDesaRaharja_2.set('fieldImages', {'id': 'TextEdit', 'nama_jalan': 'TextEdit', 'Keterangan': 'TextEdit', });
lyr_bangunanDesaRaharja_3.set('fieldImages', {'id': 'TextEdit', 'nama_bgn': 'TextEdit', 'keterangan': 'TextEdit', });
lyr_KantoratauBalaiDesaRaharja_4.set('fieldImages', {'id': 'TextEdit', 'nama_kntr': 'TextEdit', 'keterangan': 'TextEdit', });
lyr_MasjidAtauTempatIbadah_5.set('fieldImages', {'id': 'TextEdit', 'nama_msj': 'TextEdit', 'keterangan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaRaharja_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_SungaiDesaRaharja_1.set('fieldLabels', {'id': 'no label', 'nama_sngai': 'no label', 'keterangan': 'no label', });
lyr_JalanDesaRaharja_2.set('fieldLabels', {'id': 'no label', 'nama_jalan': 'no label', 'Keterangan': 'no label', });
lyr_bangunanDesaRaharja_3.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'keterangan': 'no label', });
lyr_KantoratauBalaiDesaRaharja_4.set('fieldLabels', {'id': 'no label', 'nama_kntr': 'no label', 'keterangan': 'no label', });
lyr_MasjidAtauTempatIbadah_5.set('fieldLabels', {'id': 'no label', 'nama_msj': 'no label', 'keterangan': 'no label', 'foto': 'no label', });
lyr_MasjidAtauTempatIbadah_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});