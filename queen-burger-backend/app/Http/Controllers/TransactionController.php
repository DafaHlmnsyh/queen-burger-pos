<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\TransactionItem;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'cashier_name' => 'required',
            'items' => 'required|array',
            'subtotal' => 'required|integer',
            'tax' => 'required|integer',
            'total' => 'required|integer',
        ]);

        $trx = Transaction::create([
            'cashier_name' => $request->cashier_name,
            'subtotal' => $request->subtotal,
            'tax' => $request->tax,
            'total' => $request->total,
        ]);

        foreach ($request->items as $item) {
            TransactionItem::create([
                'transaction_id' => $trx->id,
                'name' => $item['name'],
                'price' => $item['price'],
                'qty' => $item['qty'],
            ]);
        }

        return response()->json(['message' => 'Transaksi tersimpan']);
    }

    public function index()
    {
        return Transaction::with('items')
            ->orderByDesc('id')
            ->get();
    }
}

