import java.io.*;
import java.util.*;

public class Main {
    static List<int[]> buildNetwork(int n, int d, int l) {
        List<int[]> edges = new ArrayList<>();
        long extra = l - 2, spare = n - d - 1, reach = d / 2;
        if (extra < 0 || spare < extra || spare > extra * reach) return edges;
        for (int i = 1; i <= d; i++) edges.add(new int[] {i, i + 1});
        int middle = (int) reach + 1, room = d + 2;
        for (int branch = 0; branch < extra; branch++) {
            long length = Math.min(reach, spare - (extra - branch - 1));
            spare -= length;
            int last = middle;
            for (int s = 0; s < length; s++) {
                edges.add(new int[] {last, room});  // viz: add
                last = room;
                room++;
            }
        }
        return edges;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt(), l = in.nextInt();
        List<int[]> edges = buildNetwork(n, d, l);
        StringBuilder out = new StringBuilder();
        if (edges.isEmpty()) out.append("-1\n");
        for (int[] e : edges) out.append(e[0]).append(' ').append(e[1]).append('\n');
        System.out.print(out);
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
