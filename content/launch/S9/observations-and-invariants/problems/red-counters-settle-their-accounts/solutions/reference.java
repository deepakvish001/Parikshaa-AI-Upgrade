import java.io.*;
import java.util.*;

public class Main {
    // Return {number of picks, then the final balances}.
    static long[] settle(int[] balance) {
        int n = balance.length;
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + balance[i];
        long[] order = total.clone();
        Arrays.sort(order);
        int size = n + 1;
        int[] tree = new int[size + 1];
        long picks = 0;
        for (int seen = 0; seen < size; seen++) {
            int low = 0, high = size;
            while (low < high) {
                int mid = (low + high) / 2;
                if (order[mid] <= total[seen]) low = mid + 1;
                else high = mid;
            }
            int below = 0;
            for (int i = low; i > 0; i &= i - 1) below += tree[i];
            picks += seen - below;  // viz: total
            for (int i = low; i <= size; i += i & -i) tree[i]++;
        }
        long[] out = new long[n + 1];
        out[0] = picks;
        for (int i = 0; i < n; i++) out[i + 1] = order[i + 1] - order[i];
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] balance = new int[n];
        for (int i = 0; i < n; i++) balance[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long v : settle(balance)) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
