import type { Schema, Struct } from '@strapi/strapi';

export interface ReutilizableIcono extends Struct.ComponentSchema {
  collectionName: 'components_reutilizable_iconos';
  info: {
    displayName: 'Icono';
  };
  attributes: {
    icono: Schema.Attribute.Enumeration<
      [
        'mdi:tooth-outline',
        'mdi:fire',
        'mdi:glasses',
        'mdi:heart-multiple',
        'mdi:baby-face-outline',
        'mdi:flower-outline',
        'mdi:school-outline',
        'mdi:medical-bag',
        'mdi:hand-heart-outline',
        'mdi:percent-outline',
        'mdi:ticket-outline',
        'mdi:currency-usd',
        'mdi:handshake-outline',
        'mdi:gift-outline',
        'mdi:hand-coin-outline',
        'mdi:bed-outline',
        'mdi:account-group-outline',
        'mdi:store-outline',
        'mdi:airplane',
        'mdi:pine-tree',
      ]
    > &
      Schema.Attribute.DefaultTo<'mdi:tooth-outline'>;
    texto: Schema.Attribute.String;
  };
}

export interface TituloTitulo extends Struct.ComponentSchema {
  collectionName: 'components_titulo_titulos';
  info: {
    displayName: 'Titulo';
  };
  attributes: {
    principal: Schema.Attribute.String;
    secundario: Schema.Attribute.String;
  };
}

export interface TopBenefitsBeneficioDestacado extends Struct.ComponentSchema {
  collectionName: 'components_top_benefits_beneficio_destacados';
  info: {
    displayName: 'beneficio-destacado';
  };
  attributes: {
    descripcion: Schema.Attribute.RichText;
    icono: Schema.Attribute.String;
    imagen: Schema.Attribute.Media<'images' | 'files'>;
    link: Schema.Attribute.String;
    ruta: Schema.Attribute.String;
    titulo: Schema.Attribute.String;
  };
}

export interface TopBenefitsImagen extends Struct.ComponentSchema {
  collectionName: 'components_top_benefits_imagens';
  info: {
    displayName: 'imagen';
  };
  attributes: {
    alt: Schema.Attribute.String;
    descripcion: Schema.Attribute.Text;
    src: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'reutilizable.icono': ReutilizableIcono;
      'titulo.titulo': TituloTitulo;
      'top-benefits.beneficio-destacado': TopBenefitsBeneficioDestacado;
      'top-benefits.imagen': TopBenefitsImagen;
    }
  }
}
