import * as Mock from 'mockjs'
import { CategoryTree, Category } from '../types/category'

function genImage(id: number) {
  return `https://picsum.photos/seed/product_${id}/600/400`
}

export const categories: CategoryTree = {
  'home-textiles': {
    id: 'home-textiles',
    name: '家纺',
    icon: 'HomeOutlined',
    strategy: 'scene',
    subCategories: [
      { id: 'bedding', name: '床上用品', parentId: 'home-textiles' },
      { id: 'curtains', name: '窗帘布艺', parentId: 'home-textiles' },
      { id: 'carpets', name: '地毯地垫', parentId: 'home-textiles' },
    ],
    description: '温馨舒适的家居纺织品',
    bannerImage: 'https://picsum.photos/seed/home-textiles/800/200'
  },
  'clothing': {
    id: 'clothing',
    name: '服装',
    icon: 'SkinOutlined',
    strategy: 'seasonal',
    subCategories: [
      { id: 'womens', name: '女装', parentId: 'clothing' },
      { id: 'mens', name: '男装', parentId: 'clothing' },
      { id: 'kids', name: '童装', parentId: 'clothing' },
    ],
    description: '潮流时尚的当季新品',
    bannerImage: 'https://picsum.photos/seed/clothing/800/200'
  },
  'electronics': {
    id: 'electronics',
    name: '电子',
    icon: 'LaptopOutlined',
    strategy: 'tech-specs',
    subCategories: [
      { id: 'phones', name: '手机', parentId: 'electronics' },
      { id: 'computers', name: '电脑', parentId: 'electronics' },
      { id: 'accessories', name: '数码配件', parentId: 'electronics' },
    ],
    description: '前沿科技的数码产品',
    bannerImage: 'https://picsum.photos/seed/electronics/800/200'
  },
  'food': {
    id: 'food',
    name: '食品',
    icon: 'CoffeeOutlined',
    strategy: 'origin-info',
    subCategories: [
      { id: 'snacks', name: '休闲零食', parentId: 'food' },
      { id: 'fruits', name: '生鲜水果', parentId: 'food' },
      { id: 'drinks', name: '饮料冲调', parentId: 'food' },
    ],
    description: '健康美味的全球美食',
    bannerImage: 'https://picsum.photos/seed/food/800/200'
  }
}

const flatCategories = Object.values(categories);

export const products = Mock.mock({
  'list|48': [
    {
      'id|+1': 1,
      title: () => Mock.Random.ctitle(3, 8),
      desc: () => Mock.Random.csentence(10, 18),
      price: () => Mock.Random.float(49, 999, 0, 2),
      sales: () => Mock.Random.integer(100, 10000),
      'tags|1': [['新品'], ['热销'], ['新品', '热销']],
      images(this: any) {
        const id = this.id
        return [genImage(id), genImage(id + 100), genImage(id + 200)]
      },
      specs: {
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['黑色', '白色', '蓝色'],
      },
      stock: () => Mock.Random.integer(0, 999),
    },
  ],
}).list.map((p: any) => {
    const cat = Mock.Random.pick(flatCategories) as Category;
    const subCat = Mock.Random.pick(cat.subCategories);
    return { 
        ...p, 
        id: String(p.id),
        category: cat.name,
        subCategoryId: subCat.id
    };
})
